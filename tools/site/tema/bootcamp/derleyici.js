/* Mappet Bootcamp: öğrencinin kodunu denetler ve çalıştırılabilir hale getirir.

   Mappet scriptleri Nashorn'da (ES5) çalışır; tarayıcı ise daha yeni JavaScript
   kabul eder. Bu dosya kodu önce ES5 olarak ayrıştırır, sonra her çağrıya satır
   numarası ekler. Böylece hata mesajları tarayıcıdan tarayıcıya değişmez ve
   Nashorn'un söylediğine benzer, sonsuz döngü de yakalanır.

   Hem Web Worker'da (self.Derleyici) hem Node'da (module.exports) çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./acorn.js'));
  else kok.Derleyici = kur(kok.acorn);
})(typeof self !== 'undefined' ? self : this, function (acorn) {
  'use strict';

  var DONGU_SINIRI = 2000000, DERINLIK = 1500;      // DERINLIK: iç içe çağrı sınırı, tarayıcının kendi sınırından önce gelir

  // Nashorn'da hazır duran adlar. Burada olmayan bir ad kullanılırsa "x is not defined" denir.
  var HAZIR = ('Object Array String Number Boolean Math JSON Date RegExp Error TypeError RangeError ReferenceError ' +
    'SyntaxError EvalError URIError parseInt parseFloat isNaN isFinite NaN Infinity undefined encodeURIComponent ' +
    'decodeURIComponent encodeURI decodeURI escape unescape arguments mappet Java print require').split(' ');

  // ES5'te olmayan yöntemler ve karşılıkları (tools/kontrol-kod.js ile aynı liste).
  var ES6_YONTEM = {
    includes: 'indexOf(x) !== -1', startsWith: 'indexOf(x) === 0', endsWith: 'slice(-n) === x',
    repeat: 'new Array(n + 1).join(yazı)', padStart: '("0" + yazı).slice(-2)', padEnd: 'for döngüsü',
    replaceAll: 'split(a).join(b)', trimStart: 'replace(/^\\s+/, "")', trimEnd: 'replace(/\\s+$/, "")',
    find: 'filter(f)[0]', findIndex: 'for döngüsü', fill: 'for döngüsü', flat: 'concat', flatMap: 'map ve concat',
    assign: 'for (k in b) a[k] = b[k]', entries: 'Object.keys', values: 'Object.keys', sign: 'karşılaştırma',
    trunc: 'Math.floor ya da Math.ceil', hypot: 'Math.sqrt', at: '[i]', isInteger: 'Math.floor(x) === x'
  };

  // Başka yerlerden tanınan ama Mappet'te olmayan adlar.
  var YABANCI = {
    console: 'Burada console yok. Yazdırmak için p.send("...") kullan.',
    setTimeout: 'Burada setTimeout yok. Bekletmek için c.scheduleScript(tick, function (c2) { ... }) kullan.',
    setInterval: 'Burada setInterval yok. Fonksiyonun kendini c.scheduleScript ile yeniden zamanlar.',
    alert: 'Burada alert yok. Oyuncuya yazı göstermek için p.send("...") kullan.',
    document: 'Mappet scripti bir web sayfasında değil, oyunun sunucusunda çalışır; document yoktur.',
    window: 'Mappet scripti bir web sayfasında değil, oyunun sunucusunda çalışır; window yoktur.',
    module: 'module yalnız require ile açılan bir dosyada vardır. Bu dosya kendi başına çalıştırılmış: başka bir script onu require ile istemeli.',
    exports: 'exports yalnız require ile açılan bir dosyada vardır. Bu dosya kendi başına çalıştırılmış: başka bir script onu require ile istemeli.'
  };

  function hata(tur, satir, sutun, mesaj, aciklama, ek) {
    var h = { tur: tur, satir: satir, sutun: sutun, mesaj: mesaj, aciklama: aciklama };
    for (var k in ek || {}) h[k] = ek[k];
    return h;
  }

  function satirSutun(kod, yer) {
    var once = kod.slice(0, yer).split('\n');
    return { satir: once.length, sutun: once[once.length - 1].length };
  }

  // ---- Yazım hatasını açıklama ----

  /** Parantezleri ve tırnakları sayar; ilk kapanmayanı ya da fazlalığı bulur. */
  function parantezTara(kod) {
    var yigin = [], cift = { ')': '(', ']': '[', '}': '{' }, i = 0, satir = 1;
    while (i < kod.length) {
      var h = kod[i];
      if (h === '\n') { satir++; i++; continue; }
      if (h === '/' && kod[i + 1] === '/') { while (i < kod.length && kod[i] !== '\n') i++; continue; }
      if (h === '/' && kod[i + 1] === '*') {
        i += 2;
        while (i < kod.length && !(kod[i] === '*' && kod[i + 1] === '/')) { if (kod[i] === '\n') satir++; i++; }
        i += 2; continue;
      }
      if (h === '"' || h === "'") {
        var bas = i++;
        while (i < kod.length && kod[i] !== h && kod[i] !== '\n') i += kod[i] === '\\' ? 2 : 1;
        if (i >= kod.length || kod[i] === '\n') return { tirnak: h, satir: satir, yer: bas, yigin: yigin };
        i++; continue;
      }
      if ('([{'.indexOf(h) >= 0) yigin.push({ h: h, satir: satir, yer: i });
      else if (cift[h]) {
        var son = yigin[yigin.length - 1];
        if (!son) return { fazla: h, satir: satir, yer: i, yigin: yigin };
        if (son.h !== cift[h]) return { karisik: h, acik: son, satir: satir, yer: i, yigin: yigin };
        yigin.pop();
      }
      i++;
    }
    return { acik: yigin[yigin.length - 1] || null, yigin: yigin };
  }

  var KAPANAN = { '(': ')', '[': ']', '{': '}' };

  function yazimHatasi(kod, e) {
    var yer = Math.min(e.pos === undefined ? 0 : e.pos, kod.length);
    var k = satirSutun(kod, yer);
    var h = kod[yer] || '';
    var simge = (/^[\wçğıöşüÇĞİÖŞÜ$]+/.exec(kod.slice(yer)) || [h])[0];

    if (/[“”„‘’«»]/.test(h)) {
      return hata('yazim', k.satir, k.sutun, 'Expected an operand but found error',
        'Bu satırda kıvrık tırnak (' + h + ') var. Kod yalnızca düz tırnağı tanır: " . Yazıyı başka yerden kopyaladıysan tırnakları silip yeniden yaz.');
    }

    // Yeni JavaScript mi? Yeni sürümle ayrıştırılıyorsa sorun yalnızca ES5 olmamasıdır.
    try {
      acorn.parse(kod, { ecmaVersion: 2022, allowReturnOutsideFunction: true });
      var yeni = kod.slice(yer);
      var bildirim = /\b(let|const)\s*$/.exec(kod.slice(0, yer)) || /^(let|const)\b/.exec(yeni);
      var es6 = bildirim ? '"' + bildirim[1] + '" yeni JavaScript\'tir. Mappet\'in motoru eski sürümü (ES5) okur: yerine var yaz.'
        : h === '`' ? 'Ters tırnaklı yazı yeni JavaScript\'tir. Mappet\'te "..." + degisken biçiminde birleştir.'
          : /^=>/.test(yeni) || /=>/.test(kod.split('\n')[k.satir - 1]) ? 'Ok işaretli fonksiyon (=>) yeni JavaScript\'tir. Mappet\'te function (x) { ... } yaz.'
            : 'Bu yazım yeni JavaScript\'te geçerli ama Mappet\'in motoru (ES5) bunu okuyamaz.';
      return hata('yazim', k.satir, k.sutun, 'Expected ; but found ' + simge, es6);
    } catch (yok) { /* gerçekten yazım hatası */ }

    var t = parantezTara(kod);
    if (/Unterminated string/.test(e.message) || t.tirnak) {
      var ts = t.tirnak ? t.satir : k.satir;
      return hata('yazim', ts, t.tirnak ? satirSutun(kod, t.yer).sutun : k.sutun, 'Missing close quote',
        ts + '. satırda açılan tırnak kapanmamış. Yazının bittiği yere bir tırnak daha koy.');
    }
    if (/Unterminated comment/.test(e.message)) {
      return hata('yazim', k.satir, k.sutun, 'Expected */ but found eof', '/* ile başlayan yorum kapanmamış. Sonuna */ koy ya da tek satır için // kullan.');
    }
    if (yer >= kod.trimEnd().length && t.acik) {
      return hata('yazim', satirSutun(kod, kod.trimEnd().length).satir, 0, 'Expected ' + KAPANAN[t.acik.h] + ' but found eof',
        'Dosya bitti (eof: dosya sonu) ama ' + t.acik.satir + '. satırda açılan ' + t.acik.h + ' kapanmadı. Bir yere ' + KAPANAN[t.acik.h] + ' koyman gerek.');
    }
    if (t.fazla && t.yer <= yer) {
      return hata('yazim', t.satir, satirSutun(kod, t.yer).sutun, 'Expected eof but found ' + t.fazla,
        'Bu ' + t.fazla + ' fazla: açılışı yok. Ya sil ya da yukarıda eksik kalan açılışı bul.');
    }

    if (/Assigning to rvalue/.test(e.message)) {
      return hata('yazim', k.satir, k.sutun, 'Invalid left hand side for assignment',
        '= işaretinin soluna yalnızca değişken yazılır. Karşılaştırmak istiyorsan === kullan; değer ayarlayacaksan p.setHp(20) gibi bir yöntem çağır.');
    }
    // Hatanın hemen öncesindeki açık parantez
    var once = parantezTara(kod.slice(0, yer)).yigin || [];
    var acik = once[once.length - 1];
    if (acik && acik.h === '(' && (h === ';' || h === '{' || h === '}')) {
      return hata('yazim', k.satir, k.sutun, 'Expected ' + (h === '{' ? ')' : ',') + ' but found ' + h,
        acik.satir + '. satırda açılan ( kapanmadan ' + h + ' geldi. Arada bir ) eksik.');
    }
    if (acik && acik.h !== '{' && /[\w"'$(\[{]/.test(h)) {
      return hata('yazim', k.satir, k.sutun, 'Expected , but found ' + simge,
        '"' + simge + '" burada beklenmiyordu. Öncesinde virgül ya da + işareti eksik olabilir. Yazı ile değişkeni birleştirirken aralarına + konur.');
    }
    if (/reserved word|keyword/.test(e.message) || /^(class|new|default|delete|in|var|function|if|else|for|return|this|case)$/.test(simge)) {
      return hata('yazim', k.satir, k.sutun, 'Expected ident but found ' + simge,
        '"' + simge + '" JavaScript\'in kendi kelimesidir ve burada beklenmiyordu. Öncesinde eksik bir şey olabilir; değişken adı olarak da kullanılamaz.');
    }
    if (/'return' outside/.test(e.message)) {
      return hata('yazim', k.satir, k.sutun, 'Invalid return statement', 'Bu return hiçbir fonksiyonun içinde değil. Yukarıda fazladan bir } fonksiyonu erken kapatmış olabilir.');
    }
    if (!h) {
      return hata('yazim', k.satir, k.sutun, 'Expected an operand but found eof', 'Kod yarım kalmış: son satırdan sonra bir şey daha bekleniyordu.');
    }
    if (/[)\]};,]/.test(h)) {
      return hata('yazim', k.satir, k.sutun, 'Expected an operand but found ' + h,
        h + ' işaretinden önce bir değer bekleniyordu. Yarım kalmış bir + ya da = olabilir.');
    }
    return hata('yazim', k.satir, k.sutun, 'Expected ; but found ' + simge,
      '"' + simge + '" burada beklenmiyordu. Hemen öncesine bak: noktalı virgül, + işareti ya da parantez eksik olabilir.');
  }

  // ---- Ağaçta gezme ----

  function gez(dugum, ziyaret, ata) {
    if (!dugum || typeof dugum.type !== 'string') return;
    if (ziyaret(dugum, ata) === false) return;
    for (var k in dugum) {
      if (k === 'loc' || k === 'type') continue;
      var v = dugum[k];
      if (Array.isArray(v)) v.forEach(function (x) { if (x && x.type) gez(x, ziyaret, dugum); });
      else if (v && typeof v.type === 'string') gez(v, ziyaret, dugum);
    }
  }

  /** Kodu ayrıştırır: { hata } ya da { agac, metin } */
  function ayristir(kod) {
    try {
      return { agac: acorn.parse(kod, { ecmaVersion: 5, locations: true, preserveParens: true }) };
    } catch (e) {
      return { hata: yazimHatasi(kod, e) };
    }
  }

  // ---- Dönüştürme ----

  // Fonksiyonu yazıya çeviren öğrenci kendi yazdığını görsün: her gövdenin başında kaynağının yeri durur ({/*@12:40-95*/).
  var KAYNAKLAR = [], KAYNAK_NO = {}, asilYazi = Function.prototype.toString;
  function kaynakNo(kod) {
    if (KAYNAK_NO[' ' + kod] === undefined) { if (KAYNAKLAR.length > 400) { KAYNAKLAR = []; KAYNAK_NO = {}; } KAYNAK_NO[' ' + kod] = KAYNAKLAR.push(kod) - 1; }
    return KAYNAK_NO[' ' + kod];
  }
  Function.prototype.toString = function () {
    var s = asilYazi.call(this), m = /^[^{]*\{\/\*@(\d+):(\d+)-(\d+)\*\//.exec(s);
    return m && KAYNAKLAR[m[1]] ? KAYNAKLAR[m[1]].slice(m[2], m[3]) : s;
  };

  function donustur(kod, agac, taninan) {
    var ekler = [];        // [baş, son, metin, öncelik]
    var bildirilen = Object.create(null);

    function koy(bas, son, metin, sira) {
      // Satır numaraları kaymasın: silinen aralıktaki satır sonları korunur.
      var satirlar = (kod.slice(bas, son).match(/\n/g) || []).join('');
      ekler.push([bas, son, metin + satirlar, sira || 0, ekler.length]);
    }
    function satir(d) { return d.loc.start.line; }

    gez(agac, function (d) {
      if (d.type === 'VariableDeclarator') bildirilen[d.id.name] = 1;
      if (d.type === 'FunctionDeclaration' || d.type === 'FunctionExpression') {
        if (d.id) bildirilen[d.id.name] = 1;
        d.params.forEach(function (p) { bildirilen[p.name] = 1; });
      }
      if (d.type === 'CatchClause' && d.param) bildirilen[d.param.name] = 1;
    });
    // var yazılmadan değer verilen adlar: Nashorn'da çalışır, tarayıcının kendi adlarına karışmasın.
    var varsiz = [];
    gez(agac, function (d) {
      if (d.type === 'AssignmentExpression' && d.left.type === 'Identifier' && !bildirilen[d.left.name]) {
        bildirilen[d.left.name] = 1; varsiz.push(d.left.name);
      }
      if (d.type === 'ForInStatement' && d.left.type === 'Identifier' && !bildirilen[d.left.name]) {
        bildirilen[d.left.name] = 1; varsiz.push(d.left.name);
      }
    });

    function sar(govde, dongu) {
      var on = dongu ? '__d(' + satir(govde) + ');' : '';
      if (govde.type === 'BlockStatement') { if (on) koy(govde.start + 1, govde.start + 1, on, -2); return; }
      koy(govde.start, govde.start, '{' + on, -3);
      koy(govde.end, govde.end, '}', 3);
    }

    var kNo = kaynakNo(kod);
    gez(agac, function (d, ata) {
      switch (d.type) {
        case 'FunctionDeclaration': case 'FunctionExpression':
          koy(d.body.start + 1, d.body.start + 1, '/*@' + kNo + ':' + d.start + '-' + d.end + '*/', -5);
          break;
        case 'ForStatement': case 'ForInStatement': case 'WhileStatement': case 'DoWhileStatement':
          sar(d.body, true);
          break;
        case 'CallExpression': {
          var c = d.callee;
          var ilk = d.arguments[0];
          var kaynak = JSON.stringify(kod.slice(c.type === 'MemberExpression' ? c.object.start : c.start,
            c.type === 'MemberExpression' ? c.object.end : c.end).replace(/\s+/g, ' ').slice(0, 60));
          var kuyruk = ',' + satir(d) + ',' + kaynak + ',[';
          if (c.type === 'MemberExpression') {
            koy(d.start, d.start, '__c(', -1);
            if (c.computed) {
              koy(c.object.end, c.property.start, ',(');
              koy(c.property.end, c.end, ')');
            } else koy(c.object.end, c.end, ',' + JSON.stringify(c.property.name));
          } else {
            koy(d.start, d.start, '__f(', -1);
          }
          if (ilk) {
            koy(c.end, ilk.start, kuyruk, -1);
            koy(d.end - 1, d.end, '])');
          } else koy(c.end, d.end, kuyruk + '])', 1);
          break;
        }
        case 'ThrowStatement':      // hatanın satırı, onu fırlatan satırdır
          koy(d.argument.start, d.argument.start, '__t((', -4);
          koy(d.argument.end, d.argument.end, '),' + satir(d) + ')', 4);
          break;
        case 'MemberExpression': {
          var yazma = (ata.type === 'AssignmentExpression' && ata.left === d) || ata.type === 'UpdateExpression' ||
            (ata.type === 'UnaryExpression' && ata.operator === 'delete') || (ata.type === 'ForInStatement' && ata.left === d);
          if ((ata.type === 'CallExpression' && ata.callee === d) || yazma || (ata.type === 'NewExpression' && ata.callee === d)) break;
          koy(d.start, d.start, '__o(', -1);
          if (d.computed) {
            koy(d.object.end, d.property.start, ',(');
            koy(d.property.end, d.end, '),' + satir(d) + ')');
          } else koy(d.object.end, d.end, ',' + JSON.stringify(d.property.name) + ',' + satir(d) + ')');
          break;
        }
        case 'Identifier': {
          if (varsiz.indexOf(d.name) >= 0) {
            if ((ata.type === 'MemberExpression' && ata.property === d && !ata.computed) || (ata.type === 'Property' && ata.key === d) || /^(LabeledStatement|BreakStatement|ContinueStatement)$/.test(ata.type)) break;
            if ((ata.type === 'ForInStatement' || ata.type === 'AssignmentExpression' && ata.operator === '=') && ata.left === d) break;
            var yoksa = d.name + '===__ilk?__yok(' + JSON.stringify(d.name) + ',' + satir(d) + ')';
            if (ata.type === 'UnaryExpression' && ata.operator === 'typeof') koy(d.start, d.end, '(' + d.name + '===__ilk?undefined:' + d.name + ')');
            else if (ata.type === 'UpdateExpression' || ata.type === 'AssignmentExpression' && ata.left === d) { koy(ata.start, ata.start, '(' + yoksa + ':0,', -2); koy(ata.end, ata.end, ')', 2); }
            else koy(d.start, d.end, '(' + yoksa + ':' + d.name + ')');
            break;
          }
          if (bildirilen[d.name] || HAZIR.indexOf(d.name) >= 0 || (taninan || []).indexOf(d.name) >= 0) break;
          if (ata.type === 'MemberExpression' && ata.property === d && !ata.computed) break;
          if (ata.type === 'Property' && ata.key === d) break;
          if (/^(LabeledStatement|BreakStatement|ContinueStatement)$/.test(ata.type)) break;
          if (ata.type === 'UnaryExpression' && ata.operator === 'typeof') { koy(d.start, d.end, '__bos'); break; }
          koy(d.start, d.end, '__yok(' + JSON.stringify(d.name) + ',' + satir(d) + ')');
          break;
        }
      }
    }, { type: 'Kok' });

    // Aynı yere düşen eklerde: önce kapananlar, sonra dıştan içe açılanlar.
    ekler.sort(function (a, b) { return a[0] - b[0] || (a[0] === a[1] ? 0 : 1) - (b[0] === b[1] ? 0 : 1) || a[3] - b[3] || a[4] - b[4]; });
    var cikti = '', yer = 0;
    ekler.forEach(function (e) {
      cikti += kod.slice(yer, e[0]) + e[2];
      yer = Math.max(yer, e[1]);
    });
    return { kod: cikti + kod.slice(yer), varsiz: varsiz };
  }

  // ---- Çalışma zamanı ----

  var ILK = { toString: function () { return 'undefined'; } };      // var'sız ada henüz değer verilmedi: okuyan "is not defined" alır

  var ATILAN = null;      // öğrencinin son throw satırı: { e, satir, dosya }

  function ScriptHatasi(bilgi) {
    // Öğrenci catch ile yakalayınca Nashorn'daki adı görsün.
    this.name = /^java\./.test(bilgi.mesaj) ? 'JavaException' : /is not defined$/.test(bilgi.mesaj) ? 'ReferenceError' : 'TypeError';
    this.bilgi = bilgi;
    this.message = bilgi.mesaj;
    this.lineNumber = bilgi.satir;
  }
  ScriptHatasi.prototype = Object.create(Error.prototype);
  ScriptHatasi.prototype.toString = function () { return (this.name === 'JavaException' ? '' : this.name + ': ') + this.message; };

  function uzaklik(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) d[i] = [i];
    for (j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }

  /** Listeden yazılana en çok benzeyen ad; yeterince benzemiyorsa null. */
  function benzer(ad, liste) {
    var iyi = null, enAz = 99;
    ad = String(ad);      // kutu[3](…): anahtar sayı da olabilir
    if (ad.length < 3) return null;
    liste.forEach(function (x) {
      var u = x.toLowerCase() === ad.toLowerCase() ? 0.5 : uzaklik(ad.toLowerCase(), x.toLowerCase());
      if (u < enAz) { enAz = u; iyi = x; }
    });
    return enAz <= Math.max(1, Math.floor(ad.length / 3)) ? iyi : null;
  }

  /** Kodu derler. Dönen nesne: { hata } ya da { cagir(ad, argümanlar), varMi(ad), satir() }
      ek (betik.js): { deger: { module: ... } } koda verilen adlar, dosya: hatada yazacak modül adı, depo: REPL'in kutuları */
  function derle(kod, ortam, ek) {
    ek = ek || {};
    var a = ayristir(kod);
    if (a.hata) { if (ek.dosya) a.hata.dosya = ek.dosya; return { hata: a.hata }; }
    var api = ortam.api || {};
    var don = donustur(kod, a.agac, Object.keys(ek.deger || {}).concat(Object.keys(ek.depo || {})));
    var simdi = { satir: 1 }, sayac = 0, derin = 0, dosya = ek.dosya || '';

    var agir = null;      // catch ile yutulsa da söylenmesi gereken hata: donma ya da taklitte olmayan yöntem

    function at(tur, satir, mesaj, aciklama, ek) {
      var b = hata(tur, satir, null, mesaj, aciklama, ek);
      if (dosya) b.dosya = dosya;
      if (tur !== 'calisma') agir = b;
      throw new ScriptHatasi(b);
    }

    var adlar = {};
    gez(a.agac, function (d) {
      if (d.type === 'VariableDeclarator' || d.type === 'FunctionDeclaration') adlar[d.id.name] = 1;
      if (d.params) d.params.forEach(function (p) { adlar[p.name] = 1; });
    });

    function yok(ad, satir) {
      simdi.satir = satir;
      var b = benzer(ad, Object.keys(adlar).concat(['mappet', 'Math', 'Date', 'String', 'Number']));
      at('calisma', satir, '"' + ad + '" is not defined', YABANCI[ad] || ('"' + ad + '" adında bir kutu (değişken) ya da fonksiyon yok.' +
        (b ? ' Şunu mu demek istedin: ' + b + '?' : ad.length < 3 ? ' Kodundaki kutular: ' + Object.keys(adlar).slice(0, 8).join(', ') + '.'
          : ' Bir yazı göndermek istiyorsan tırnak içine al: "' + ad + '".')), { oneri: b });
    }

    function sinifi(o) { return o && o.__sinif; }

    function yontemYok(o, ad, satir, kaynak) {
      if (typeof o.__aciklama === 'function') at('calisma', satir, o + ' has no such function "' + ad + '"', o.__aciklama(ad));      // java.js: Java sınıfı ya da ham nesne
      var s = sinifi(o), mesaj = kaynak + '.' + ad + ' is not a function';
      if (/^\d+$/.test(ad)) at('calisma', satir, kaynak + '[' + ad + '] is not a function', '"' + kaynak + '" içinde ' + ad + ' numaralı bir fonksiyon yok. Numarayı ve döngünün nerede durduğunu denetle.');
      if (s && api[s]) {
        var hepsi = Object.keys(api[s]).filter(function (x) { return x !== '__ust'; });
        for (var u = api[s].__ust; u && api[u]; u = api[u].__ust) hepsi = hepsi.concat(Object.keys(api[u]));
        if (hepsi.indexOf(ad) >= 0) {
          at('taklit', satir, kaynak + '.' + ad + '(...)', '"' + ad + '" gerçek Mappet\'te var ama bu sayfadaki taklit oyun onu bilmiyor. Kodun yanlış değil; oyunda dene.');
        }
        if ((s === 'IScriptEntity' || s === 'IScriptPlayer') && api.IScriptNpc && api.IScriptNpc[ad]) {
          at('calisma', satir, mesaj, '"' + ad + '" yalnızca NPC\'lerde var, "' + kaynak + '" ise burada NPC değil: ' + String(o.getName()).replace(/§./g, '') + '. Önce ' + kaynak + '.isNpc() ile denetle.');
        }
        if ((s === 'IScriptEntity' || s === 'IScriptNpc') && api.IScriptPlayer && api.IScriptPlayer[ad]) {
          at('calisma', satir, mesaj, '"' + ad + '" yalnızca oyuncularda var, "' + kaynak + '" ise burada oyuncu değil: ' + String(o.getName()).replace(/§./g, '') + '. Önce ' + kaynak + '.isPlayer() ile denetle.');
        }
        var b = benzer(ad, hepsi);
        at('calisma', satir, mesaj, '"' + ad + '" adında bir emir yok.' + (b ? ' Şunu mu demek istedin: ' + b + '? Büyük ve küçük harf de aynı olmalı.' : ' Adını API sayfasından denetle.'), { oneri: b });
      }
      if (o instanceof JavaListe) {
        at('calisma', satir, mesaj, 'Bu bir Mappet (Java) listesi. Uzunluğu size(), elemanı get(i) ile alınır; ' + ad + ' burada yok.' +
          (/^(filter|map|sort|slice|push|join|reverse|concat|forEach)$/.test(ad) ? ' Önce diziye çevir: Java.from(' + kaynak + ').' : ''));
      }
      if (ES6_YONTEM[ad]) at('calisma', satir, mesaj, '"' + ad + '" yeni JavaScript\'tir, Mappet\'in motorunda yok. Yerine: ' + ES6_YONTEM[ad]);
      if (o && typeof o === 'object' && typeof o.x === 'number' && typeof o.y === 'number') {
        at('calisma', satir, mesaj, 'Bu bir konum. İçinde x, y ve z değerleri var; onlar parantezsiz yazılır: ' + kaynak + '.x');
      }
      var dizi = Array.isArray(o);
      var js = dizi ? ['push', 'pop', 'shift', 'unshift', 'slice', 'splice', 'join', 'indexOf', 'sort', 'reverse', 'concat', 'filter', 'map', 'forEach']
        : typeof o === 'string' ? ['toLowerCase', 'toUpperCase', 'indexOf', 'slice', 'split', 'trim', 'replace', 'charAt', 'substring']
          : o === Math ? ['floor', 'ceil', 'round', 'random', 'min', 'max', 'abs', 'sqrt', 'pow'] : o && typeof o === 'object' ? Object.keys(o) : [];
      var bj = benzer(ad, js);
      at('calisma', satir, mesaj, (dizi ? 'Bu bir dizi. ' : typeof o === 'string' ? 'Bu bir yazı. ' : typeof o === 'number' ? 'Bu bir sayı. ' : '') +
        '"' + ad + '" adında bir emri yok.' + (bj ? ' Şunu mu demek istedin: ' + bj + '?' : ''), { oneri: bj });
    }

    function imzaDenetle(o, ad, satir, kaynak, arg) {
      var s = sinifi(o);
      while (s && api[s] && !api[s][ad]) s = api[s].__ust;
      if (!s || !api[s] || !Array.isArray(api[s][ad])) return;      // toString gibi her nesnede olanlar listede yoktur
      var secenek = api[s][ad], n = arg.length;
      for (var u = api[s].__ust; u && api[u]; u = api[u].__ust) if (api[u][ad]) secenek = secenek.concat(api[u][ad]);
      if (secenek.some(function (x) { return n >= x[0] && n <= x[1]; })) return;
      var istenen = secenek.map(function (x) { return x[0]; }).filter(function (x, i, d) { return d.indexOf(x) === i; }).sort(function (x, y) { return x - y; });
      at('calisma', satir, 'Can not invoke method ' + ad + ' with the passed arguments; they do not match any of its method signatures.',
        kaynak + '.' + ad + ' ' + (istenen.length === 1 && !istenen[0] ? 'parantez içinde bilgi istemez' : istenen.join(' ya da ') + ' bilgi ister') +
        ', sen ' + (n || 'hiç') + ' ' + (n ? 'tane verdin.' : 'vermedin.'));
    }

    function java(e, satir) {
      if (e instanceof ScriptHatasi) { if (!e.bilgi.satir) { e.bilgi.satir = satir; if (dosya) e.bilgi.dosya = dosya; } return e; }
      if (e && e.denetim) return e;
      if (e instanceof RangeError || (e && /too much recursion|call stack/i.test(e.message || ''))) {
        return new ScriptHatasi(hata('calisma', satir, null, 'java.lang.StackOverflowError',
          'Bir fonksiyon durmadan kendini çağırıyor. Tekrar gerekiyorsa for kullan ya da c.scheduleScript ile sonraya bırak.'));
      }
      return e;
    }

    var arac = {
      c: function (o, ad, satir, kaynak, arg) {
        simdi.satir = satir;
        if (o === null) at('calisma', satir, 'null has no such function "' + ad + '"', '"' + kaynak + '" boş (null): Mappet aradığın şeyi bulamadı. Onu kullanan satırı şarta bağla: if (' + (/^[\w$]+$/.test(kaynak) ? kaynak : 'kutu') + ') { … }');
        if (o === undefined) at('calisma', satir, 'Cannot read property "' + ad + '" from undefined', '"' + kaynak + '" tanımsız (undefined): bu kutuya hiç değer konmamış ya da öyle bir eleman yok.');
        var f = o[ad];
        if (typeof f !== 'function') yontemYok(o, ad, satir, kaynak);
        if ((typeof o === 'string' || Array.isArray(o) || o === Math || o === Number || o === Object) && ES6_YONTEM[ad]) yontemYok(o, ad, satir, kaynak);
        imzaDenetle(o, ad, satir, kaynak, arg);
        if (o.__sinif && ortam.sayim) ortam.sayim[ad] = (ortam.sayim[ad] || 0) + 1;
        var r;
        try { r = f.apply(o, arg); } catch (e) { throw java(e, satir); }
        simdi.satir = satir;
        return r;
      },
      f: function (f, satir, kaynak, arg) {
        simdi.satir = satir;
        if (typeof f !== 'function') {
          at('calisma', satir, f === undefined ? 'Cannot call undefined' : kaynak + ' is not a function',
            '"' + kaynak + '" bir fonksiyon değil, o yüzden parantezle çağrılamaz.');
        }
        var r;
        if (++derin > DERINLIK) { derin = 0; throw java(new RangeError('derin'), satir); }
        try { r = f.apply(undefined, arg); } catch (e) { throw java(e, satir); } finally { if (derin) derin--; }
        simdi.satir = satir;
        return r;
      },
      o: function (o, ad, satir) {
        simdi.satir = satir;
        if (o === null) at('calisma', satir, 'Cannot get property "' + ad + '" of null', 'Boş (null) bir değerin içinden "' + ad + '" okunmak istendi. Bir önceki satırın sonucu boş gelmiş.');
        if (o === undefined) at('calisma', satir, 'Cannot read property "' + ad + '" from undefined', 'Tanımsız bir değerin içinden "' + ad + '" okunmak istendi. Dizide olmayan bir sıra ya da değer döndürmeyen bir fonksiyon olabilir.');
        return o[ad];
      },
      d: function (satir) {
        simdi.satir = satir;
        if (ortam.is) ortam.is.dongu++;       // olcum.js: ölçüm açıkken yapılan işi sayar
        if (++sayac > DONGU_SINIRI) {
          at('sonsuz', satir, 'Sunucu yanıt vermiyor (Can\'t keep up!)',
            'Bu döngü hiç bitmiyor. Gerçek sunucuda oyun herkes için donardı; burada durdurduk. Döngünün koşulu bir gün yanlış olmalı.');
        }
      },
      t: function (e, satir) {
        simdi.satir = satir; ATILAN = { e: e, satir: satir, dosya: dosya };
        if (e instanceof Error && !(e instanceof ScriptHatasi)) Object.defineProperty(e, 'lineNumber', { value: satir, configurable: true, writable: true });
        return e;
      },
      yok: yok
    };

    var bagimli = {
      __ilk: ILK, mappet: ortam.mappet, Java: ortam.Java, Date: ortam.Date || Date, print: function () { }, require: modulYok,
      __c: arac.c, __f: arac.f, __o: arac.o, __d: arac.d, __t: arac.t, __yok: arac.yok, __bos: undefined
    };
    for (var verilen in ek.deger || {}) bagimli[verilen] = ek.deger[verilen];
    if (ek.depo) bagimli.__depo = ek.depo;
    var adDizisi = Object.keys(bagimli);
    var bul, deger;
    try {
      // İlk satıra eklenir ki satır numaraları aynı kalsın.
      var kur = (0, eval)('(function (' + adDizisi.join(',') + ') { ' + (don.varsiz.length ? 'var ' + don.varsiz.map(function (x) { return x + '=__ilk'; }).join(',') + '; ' : '') + (ek.depo ? 'with (__depo) { ' : '') +
        don.kod + '\n;return function (__ad) { return eval("typeof " + __ad + " === \'undefined\' ? null : " + __ad); }; ' + (ek.depo ? '} ' : '') + '})');
      deger = kur.apply(undefined, adDizisi.map(function (k) { return bagimli[k]; }));
      bul = function (ad) { var f = deger(ad); return typeof f === 'function' ? f : null; };
    } catch (e) {
      return { hata: hataBilgisi(e, simdi.satir) };
    }

    function hataBilgisi(e, satir) {
      e = java(e, satir);
      if (e instanceof ScriptHatasi) return e.bilgi;
      if (e instanceof SyntaxError && /JSON/.test(e.message)) return hata('calisma', satir, null, 'SyntaxError: Invalid JSON', 'JSON.parse bu yazıyı okuyamadı: yazı boş, yarım ya da JSON değil.');
      var at_ = ATILAN && ATILAN.e === e ? ATILAN : { satir: satir };
      // Ad başka bir fonksiyonun kutusuysa tarama onu tanır, burada çalışırken bulunamaz
      var m = e instanceof ReferenceError && /(?:^(\S+) is not defined|variable: (\S+))$/.exec(e.message), ad = m && (m[1] || m[2]);
      return hata('calisma', at_.satir, null, ad ? e.name + ': ' + ad + ' is not defined' : e instanceof Error ? e.name + ': ' + e.message : String(e), ad ? '"' + ad + '" bu fonksiyonun içinde bilinmiyor, başka bir fonksiyonun kutusu. Çağırırken parantez içinde yolla ya da burada yeniden al.' : 'Script bu satırda durdu.', at_.dosya ? { dosya: at_.dosya } : undefined);
    }

    return {
      agac: a.agac,
      sifirla: function () { sayac = 0; },
      varMi: function (ad) { return /^[A-Za-z_$][\w$]*$/.test(ad) && !!bul(ad); },
      /** Fonksiyonu çalıştırır. Hata olursa bilgisini döndürür, olmazsa null. */
      cagir: function (f, arg) {
        sayac = 0;
        if (typeof f === 'string') {
          var ad = f;
          f = /^[A-Za-z_$][\w$]*$/.test(ad) ? bul(ad) : null;
          if (!f) {
            var fonksiyonlar = [];
            a.agac.body.forEach(function (d) { if (d.type === 'FunctionDeclaration') fonksiyonlar.push(d.id.name); });
            var b = benzer(ad, fonksiyonlar);
            return hata('calisma', null, null, 'Script is either missing or has no main function! NoSuchMethodException: No such function ' + ad,
              'Mappet "' + ad + '" adında bir fonksiyon aradı ve bulamadı.' + (b ? ' Senin kodunda "' + b + '" var; harflerin sırasına bak.' : ' Kodda function ' + ad + '(c) satırı olmalı.'));
          }
        }
        agir = null;
        try { f.apply(undefined, arg || []); return agir; } catch (e) {
          if (e && e.denetim) throw e;
          return hataBilgisi(e, simdi.satir);
        }
      },
      /** Denetimler için: en dıştaki değişkenin değeri. */
      degisken: function (ad) { var v = deger(ad); return v === ILK ? null : v; },
      /** Denetimler için: fonksiyonu çağırıp sonucunu verir, hatayı fırlatır. */
      deger: function (ad, arg) {
        sayac = 0;
        try { return bul(ad).apply(undefined, arg); } catch (e) { throw e && e.denetim ? e : new ScriptHatasi(hataBilgisi(e, simdi.satir)); }
      }
    };
  }

  /** Tek dosyalık kodda modül yoktur. Panelde betik.js yerine gerçeğini koyar. */
  function modulYok(ad) {
    throw new ScriptHatasi(hata('calisma', null, null, 'Error: require: module \'' + ad + '\' not found. Modules are other .js scripts, named with a string literal, e.g. require(\'lib/util\')',
      'require başka bir script dosyasını adıyla ister. Bu adımda tek dosya var; "' + ad + '" adında bir modül yok.'));
  }

  /** Mappet'in verdiği listeler: uzunluk size(), eleman get(i). */
  function JavaListe(dizi) { this._d = dizi.slice(); for (var i = 0; i < dizi.length; i++) this[i] = dizi[i]; Object.defineProperty(this, 'length', { get: function () { return this._d.length; } }); }
  JavaListe.prototype.size = function () { return this._d.length; };
  JavaListe.prototype.isEmpty = function () { return !this._d.length; };
  JavaListe.prototype.get = function (i) {
    if (!(i >= 0 && i < this._d.length)) {
      throw new ScriptHatasi(hata('calisma', null, null, 'java.lang.IndexOutOfBoundsException: Index: ' + i + ', Size: ' + this._d.length,
        'Listede ' + this._d.length + ' eleman var ve saymaya 0\'dan başlanır; ' + i + ' numaralı eleman yok. Döngüde i < liste.size() yaz.'));
    }
    return this._d[i];
  };
  JavaListe.prototype.contains = function (x) { return this._d.indexOf(x) >= 0; };
  JavaListe.prototype.indexOf = function (x) { return this._d.indexOf(x); };
  JavaListe.prototype.toString = function () { return '[' + this._d.join(', ') + ']'; };

  return { ayristir: ayristir, derle: derle, gez: gez, benzer: benzer, hata: hata, ScriptHatasi: ScriptHatasi, JavaListe: JavaListe, donustur: donustur };
});
