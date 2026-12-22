/* Mappet Bootcamp: script yöneticisi. Birden çok script, require, kütüphaneler, script deposu, REPL.

   Kurulumda: scripts: { "lib/cuzdan": "...", market: "..." }   ad klasörlü olabilir, .js yazılmaz
              betik: { "lib/cuzdan": { benzersiz: false, genel: false, kutuphaneler: ["ortak"] } }   Script ayarları; yazılmayan ilk değerdedir
              depolar: { oyun: { rekor: 5 } }      script depoları (script_data klasörü)
              log: [{ duzey, yazi, sn }]           Loglar panelindeki eski satırlar

   Kurallar Mappet'in Script, ScriptModules, ScriptManager ve ScriptStorage sınıflarındaki gibidir:
   modül, onu isteyen scriptle birlikte yüklenir ve o script yeniden yüklenene kadar değişmez. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./uretim.js'), require('./derleyici.js'), require('./taklit.js'), require('./guvenlik.js'), require('./sunucu.js'));
  else kur(kok.Sistem, kok.Derleyici, kok.Taklit, kok.Guvenlik, kok.Sunucu);
})(typeof self !== 'undefined' ? self : this, function (Sistem, D, T, G, S) {
  'use strict';

  var P = Sistem.prototype, A = T.arac, var_ = function (n, a) { return !!n && Object.prototype.hasOwnProperty.call(n, a); };
  var AYAR = { benzersiz: true, genel: false, kutuphaneler: [] };

  function ayar(k, ad) { return Object.assign({}, AYAR, (k.betik || {})[ad]); }
  Sistem.betikAyar = ayar;
  function hata(mesaj, aciklama) { return new D.ScriptHatasi(D.hata('calisma', null, null, mesaj, aciklama)); }

  /** require'a yazılan addan script adı: "./lib/x.js" ile "lib/x" aynıdır. Olmaz bir adsa null. */
  function yol(y) {
    var s = String(y).replace(/^\.\//, '').replace(/\.js$/, '');
    if (!s || s.length > 128 || /[\\:*?"<>|.]/.test(s)) return null;
    return s.split('/').every(function (p) { return p && p.trim() === p; }) ? s : null;
  }

  /** Kodda tırnak içinde yazılmış require adları. Mappet de yalnız bunları bulur; toplanarak kurulan ad bulunmaz. */
  function istenenler(kod) {
    var l = [];
    kod.replace(/(^|[^.\w$])require\s*\(\s*(["'])([^"'\\\r\n]+)\2\s*\)/g, function (_, __, ___, ad) { l.push(ad); });
    return l;
  }

  // ---- Script yükleme ----

  /** Scriptin çalışan hali: kendi metni, kütüphaneleri ve istediği modüller yüklendiği andaki gibi kalır. */
  P.betikYukle = function (ad) {
    var self = this, l = this.k.scripts, a = ayar(this.k, ad), parca = [], modul = {}, bellek = {}, sira, s, m;
    Object.keys(l).filter(function (x) { return x !== ad && ayar(self.k, x).genel; }).sort().concat(a.kutuphaneler).forEach(function (x) {
      if (x === ad || parca.some(function (p) { return p.ad === x; })) return;
      if (var_(l, x)) parca.push({ ad: x, kod: l[x] }); else self.not('"' + ad + '" scriptinin kütüphanesi "' + x + '" yok. Mappet bunu yalnız sunucu konsoluna yazar: Script library ' + x + '.js failed to load');
    });
    parca.push({ ad: ad, kod: l[ad] });
    // Modüllerin metni şimdi alınır; sonradan değişen modülü bu script görmez.
    sira = parca.map(function (p) { return p.kod; });
    while (sira.length) istenenler(sira.pop()).forEach(function (y) { var x = yol(y); if (x && x !== ad && var_(l, x) && !var_(modul, x)) { modul[x] = l[x]; sira.push(l[x]); } });

    function gerek(y) {
      var x = yol(y), eslesen;
      if (!x || !var_(modul, x)) {
        eslesen = Object.keys(l).filter(function (n) { return n !== ad && n.split('/').pop() === String(y).replace(/\.js$/, '').split(/[\/\\]/).pop(); })[0];
        throw hata('Error: require: module \'' + y + '\' not found. Modules are other .js scripts, named with a string literal, e.g. require(\'lib/util\')',
          x && var_(l, x) && x !== ad ? 'Bu ad kodda tırnak içinde bir bütün olarak yazılmamış. Mappet modülleri script çalışmadan önce arar; adı require("' + x + '") diye yaz.'
            : x === ad ? 'Script kendini isteyemez.'
              : !x ? 'Bu bir modül adı olamaz. Klasör / ile ayrılır, ters bölü ve .. kullanılmaz: require("lib/cuzdan")'
                : '"' + y + '" adında bir script yok.' + (eslesen ? ' Klasörünü de yaz: require("' + eslesen + '")' : ' Ad, Scriptler listesindeki adla harfi harfine aynı olmalı.'));
      }
      if (bellek[x]) return bellek[x].m.exports;      // ikinci istekte (döngüde yarım da olsa) aynı nesne döner
      m = { exports: {} }; bellek[x] = { m: m, s: null };
      var d = bellek[x], g = D.derle(modul[x], self.o, { dosya: x, deger: { module: m, exports: m.exports, require: gerek } });
      if (g.hata) { delete bellek[x]; throw new D.ScriptHatasi(g.hata); }
      d.s = g; return d.m.exports;
    }

    /** Kütüphaneler kodun önüne eklenir; hatadaki satır kendi dosyasının satırına çevrilir. */
    function cevir(h) {
      if (!h || h.dosya || !h.satir || parca.length < 2) return h;
      for (var i = 0, n = h.satir; i < parca.length; i++) {
        var u = parca[i].kod.split('\n').length;
        if (n <= u || i === parca.length - 1) { h.satir = n; if (parca[i].ad !== ad) h.dosya = parca[i].ad; return h; }
        n -= u;
      }
    }
    s = D.derle(parca.map(function (p) { return p.kod; }).join('\n'), this.o, { deger: { require: gerek } });
    if (s.hata) return { hata: cevir(s.hata), ad: ad };
    return Object.assign({}, s, {
      ad: ad, moduller: bellek,
      cagir: function (f, arg) { for (var x in bellek) if (bellek[x].s) bellek[x].s.sifirla(); return cevir(s.cagir(f, arg)); }
    });
  };

  function kimlik(k, ad) { return JSON.stringify([k.scripts[ad], ayar(k, ad)]); }

  /** Adıyla script. Benzersiz açıksa yüklü hali kullanılır, kapalıysa her çalışmada baştan yüklenir. */
  P.script = function (ad) {
    var l = this.k.scripts || {}, y;
    if (!var_(l, ad)) { ad = String(ad).replace(/\.js$/, ''); if (!var_(l, ad)) return null; }
    y = this.derli[ad];
    if (y && ayar(this.k, ad).benzersiz) return y.s;
    y = this.derli[ad] = { kimlik: kimlik(this.k, ad), s: this.betikYukle(ad) };
    return y.s;
  };

  /** Panelde kaydetmek yalnız kaydedilen scripti yeniler; onu isteyen ötekiler eskisiyle çalışmaya devam eder. */
  var kur = P.kur;
  P.kur = function (k) {
    var eski = this.derli || {}, ad;
    kur.call(this, k);
    for (ad in eski) if (var_(this.k.scripts, ad) && eski[ad].kimlik === kimlik(this.k, ad) && !this.derli[ad]) this.derli[ad] = eski[ad];
  };
  (Sistem.KUR = Sistem.KUR || []).push(function () {
    var o = this.o;
    if (this.k.depolar && !o.depolar) o.depolar = JSON.parse(JSON.stringify(this.k.depolar));
    // Sunucu yeniden açıldıysa sunucunun state'leri states.json dosyasından gelir (sunucu.js).
    var sn = this.k.sunucu && this.k.sunucu[S.ana(this.k)];
    if (sn && sn.acik && o.acilisNo !== (sn.acilis || 0)) { o.acilisNo = sn.acilis || 0; for (var a in o.defter._.d) delete o.defter._.d[a]; Object.assign(o.defter._.d, JSON.parse(JSON.stringify(sn.bellek || {}))); o.kirli = true; }
    // Dünya açılınca Benzersiz scriptler yüklenir: modüllerin o anki metnini o zaman alırlar.
    if (this.onYukle || !this.k.betik && !this.k.araclar) return;
    this.onYukle = true;
    for (var ad in this.k.scripts) if (ayar(this.k, ad).benzersiz && !this.derli[ad]) { var s = this.script(ad); if (s.hata) this.hataYaz(ad, 'yükleme', s.hata); }
  });

  /** Modülün içindeki hata, onu isteyen scriptin hatasıdır; ama satır modülün satırıdır. */
  P.hataYaz = function (ad, f, h) {
    var l = this.hatalar[ad] = this.hatalar[ad] || [], d = h.dosya && h.dosya !== ad ? h.dosya : null;
    l.push({ satir: h.satir, mesaj: (d ? d + ' (in ' + ad + '): ' : '') + h.mesaj, fonksiyon: f, tick: this.o.tick });
    if (l.length > 20) l.shift();
    h.script = d || ad;
    this.o.yay({ t: 'scripthatasi', ad: d || ad, ana: d ? ad : undefined, fonksiyon: f, hata: h });
    this.bildir('§c[Mappet]§f §7' + ad + '§f scriptinde hata var. Ayrıntı için §7/mp script errors ' + ad + '§f yazın.');
  };

  /** Bütünlük: panel dışından değişmiş script log kipinde çalışır ve bildirilir, enforce kipinde çalışmaz. */
  var calistir = P.calistir;
  P.calistir = function (ad, f, b) {
    var k = this.k, suclu = G.onaysiz(k, ad), kip = suclu !== null && k.guvenlik.ayar.ScriptIntegrity, durdu = kip === 'enforce', d = kip && G.butunluk(k)[suclu];      // suclu: scriptin kendisi ya da istediği modül
    if (durdu || kip === 'log') {
      this.bildir('§eMappet: §7' + suclu + '§e script\'i panel dışından ' + (d === 'NEW' ? 'eklendi' : 'değiştirildi') + ' ve onaylı değil. ' + (durdu ? 'Çalıştırılmadı.' : 'Bütünlük listesi şimdilik yalnızca kaydettiği için çalıştırıldı.') +
        ' Bakın, sonra sunucu konsolunda onaylayın: §7/mp security approve ' + suclu + '§e (ya da panelde kaydedin).');
      if (durdu) return { hata: null, durdu: true };
    }
    return calistir.call(this, ad, f, b);
  };

  // ---- /mp script: reload, disable, enable, eval, dts ----

  var KS = Sistem.KOMUT.script;
  function yokMu(self, ad) { return !var_(self.k.scripts, ad) && !var_(self.k.scripts, ad = String(ad).replace(/\.js$/, '')) ? null : ad; }
  KS.reload = {
    en: 1, kullanim: '<script|*>', yap: function (a, kim, yanlis) {
      var self = this, hepsi = a[0] === '*', ad = hepsi ? null : yokMu(this, a[0]), l;
      if (!hepsi && !ad) return yanlis('§7' + a[0] + '§f kimlikli script yok!');
      hepsi = hepsi || ayar(this.k, ad).genel;
      l = hepsi ? Object.keys(this.k.scripts || {}) : [ad];
      l.forEach(function (x) {
        delete self.derli[x]; delete self.hatalar[x];
        // Benzersiz olanlar hemen yüklenir: içindeki en dıştaki kod şimdi çalışır.
        if (ayar(self.k, x).benzersiz) { var s = self.script(x); if (s && s.hata) self.hataYaz(x, 'yükleme', s.hata); }
      });
      this.bildir(hepsi ? '§7' + l.length + '§f script diskten yeniden yüklendi; hata sayıları sıfırlandı.' : '§7' + ad + '§f scripti diskten yeniden yüklendi; hata sayısı sıfırlandı.');
      return 1;
    }
  };
  KS.eval = { en: 1, kullanim: '<kod>', yap: function (a) { var s = this.repl(a.join(' ')); this.bildir(s.cikti); return s.hata ? 0 : 1; } };
  KS.dts = {
    en: 0, kullanim: '', yap: function () {
      this.o.yay({ t: 'yapildi', ad: 'dts' });
      this.bildir('Script API türleri §7config/mappet/mappet.d.ts§f dosyasına yazıldı. VS Code\'da script\'in en üstüne §7/// <reference path="mappet.d.ts" />§f yazın (dosya yanında olsun).');
      return 1;
    }
  };

  // ---- Script deposu: c.getStorage() ----

  function anahtar(k) { if (k === null || k === undefined || k === '') throw hata('java.lang.IllegalArgumentException: The storage key is empty', 'Depoda her değerin bir adı vardır; ad boş geldi.'); return String(k); }
  function javaSayi(n) { return typeof n === 'number' && n % 1 === 0 && Math.abs(n) < 1e7 ? n.toFixed(1) : String(n); }
  var Depo = A.sinif('IScriptStorage', {
    get: function (k) { k = anahtar(k); return var_(this._.d(), k) ? this._.d()[k] : null; },
    getString: function (k) { var v = this.get(k); return v === null ? '' : typeof v === 'number' ? javaSayi(v) : String(v); },
    getNumber: function (k) { var v = this.get(k); return typeof v === 'number' ? v : 0; },
    getBoolean: function (k) { return this.get(k) === true; },
    set: function (k, v) {
      k = anahtar(k);
      if (v === null || v === undefined) { this.remove(k); return; }
      if (!/^(string|number|boolean)$/.test(typeof v)) {
        throw hata('java.lang.IllegalArgumentException: Script storage keeps only text, numbers and true/false; save objects as text with JSON.stringify',
          'Depo yalnız yazı, sayı ve true/false tutar. Nesneyi ya da diziyi JSON.stringify ile yazıya çevirip koy.');
      }
      this._.d()[k] = v; this._.o.kirli = true;
    },
    has: function (k) { return var_(this._.d(), anahtar(k)); },
    remove: function (k) { delete this._.d()[anahtar(k)]; this._.o.kirli = true; },
    getKeys: function () { return new D.JavaListe(Object.keys(this._.d()).sort()); },
    clear: function () { var d = this._.d(); for (var k in d) delete d[k]; this._.o.kirli = true; }
  });
  function depo(o, ad) { o.depolar = o.depolar || JSON.parse(JSON.stringify((o.ayar_ || {}).depolar || {})); return o.depolar[ad] = o.depolar[ad] || {}; }
  A.Olay.getStorage = function () {
    var h = this._, o = h.o, ad = String(h.script || '').replace(/\.js$/, '');
    if (h.repl || h.fonksiyon === null || o.sistem && !var_(o.sistem.k.scripts, ad)) {
      throw hata('java.lang.IllegalStateException: Only a saved script has storage (not inline trigger code or the REPL)',
        h.fonksiyon === null && !h.repl ? 'Zamanlanmış fonksiyonun olayında depo yoktur. Depoyu önceden al: var depo = c.getStorage(); sonra içeride depo kutusunu kullan.'
          : 'Depo adını scriptin adından alır. Satır içi kodun ve REPL\'in adı olmadığı için deposu da yoktur. Kodu bir script olarak kaydet.');
    }
    return A.yeni(Depo, { o: o, d: function () { return depo(o, ad); } });
  };
  A.Fabrika.dump = function (x) { return dok(x); };
  function dok(x) {
    var s = x && x.__sinif, l = [], u;
    if (!s) return typeof x === 'object' && x ? JSON.stringify(x, null, 4) : String(x);
    for (u = Object.getPrototypeOf(x); u && u.__sinif; u = Object.getPrototypeOf(u)) Object.keys(u).forEach(function (k) { if (l.indexOf(k) < 0) l.push(k); });
    return s + ' {\n' + l.sort().map(function (k) { return '    ' + k + '()'; }).join('\n') + '\n}';
  }

  // ---- REPL: yazılan satır sunucuda hemen çalışır ----

  /** { cikti, hata }. Kutular oyuncu çıkana kadar durur. */
  P.repl = function (kod) {
    var self = this, o = this.o, d = this.replDepo, cikti = [], a, son, metin = kod, s, c, h;
    if (!d) {
      c = o.olay(o.ben, {}, null, ''); c._.repl = true;
      d = this.replDepo = { c: c, s: o.ben };
    }
    function yaz(v) { cikti.push(v === null || v === undefined ? '§7undefined' : metne(v)); }
    a = D.ayristir(kod);
    if (a.hata) return { cikti: '§c' + a.hata.mesaj + (a.hata.satir ? ' (satır ' + a.hata.satir + ')' : ''), hata: a.hata };
    a.agac.body.forEach(function (n) {
      if (n.type === 'VariableDeclaration') n.declarations.forEach(function (v) { if (!var_(d, v.id.name)) d[v.id.name] = undefined; });
      if (n.type === 'FunctionDeclaration') son = (son || []).concat(n.id.name);
      if (n.type === 'ExpressionStatement' && n.expression.type === 'AssignmentExpression' && n.expression.left.type === 'Identifier' && !var_(d, n.expression.left.name)) d[n.expression.left.name] = undefined;
    });
    // Son satır bir değerse alınır: print yoksa ekrana o yazılır.
    var n = a.agac.body[a.agac.body.length - 1], ondalik = false;
    D.gez(a.agac, function (g) { if (g.type === 'CallExpression' && g.callee.name === 'print' && cift(g.arguments[0])) ondalik = true; });
    if (n && n.type === 'ExpressionStatement') metin = kod.slice(0, n.expression.start) + '__son(' + kod.slice(n.expression.start, n.expression.end) + ')' + kod.slice(n.expression.end);
    (son || []).forEach(function (f) { metin += '\n;__tut("' + f + '",' + f + ');'; });
    son = undefined;
    s = D.derle(metin, o, { depo: d, deger: { print: function (m) { yaz(ondalik && typeof m === 'number' ? javaSayi(m) : m); }, __son: function (v) { son = v; }, __tut: function (f, v) { d[f] = v; } } });
    o.kirli = true;
    if (s.hata) { h = s.hata; return { cikti: '§c' + (h.satir ? h.satir + '. satır: ' : '') + h.mesaj, hata: h }; }
    if (!cikti.length) yaz(typeof son === 'number' && n && cift(n.expression) ? javaSayi(son) : son);
    return { cikti: cikti.join('\n'), hata: null };
  };
  /** Bu emirler Java'da ondalıklı sayı verir; REPL onları 5.0 diye yazar. */
  function cift(n) { return !!n && n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && /^(getNumber|getExpiry|getHp|getMaxHp|add|random)$/.test(n.callee.property.name); }
  function metne(v) {
    if (typeof v === 'number') return String(v);
    if (typeof v === 'string' || typeof v === 'boolean') return String(v);
    if (typeof v === 'function') return String(v);
    if (Array.isArray(v)) return v.join(',');
    if (v instanceof D.JavaListe) return '[' + v._d.map(metne).join(', ') + ']';
    if (v && v.__sinif) return v.__sinif.replace(/^I/, '') + (v.getName ? ' ' + v.getName() : '');
    return v && v.toString !== Object.prototype.toString ? String(v) : '[object Object]';
  }
  Sistem.IS = Sistem.IS || {};
  Sistem.IS.repl = function (i) {
    var s = this.repl(i.kod);
    this.o.yay({ t: 'repl', kod: i.kod, cikti: s.cikti, hata: !!s.hata });
    return s;
  };

  /** Süreli state'ler: { oyuncu: { cift_xp: 598 }, sunucu: {} }, kalan saniye. */
  T.Ortam.prototype.sureler = function () {
    var o = this;
    function al(d) { var s = d._.sure || {}, y = {}; for (var k in s) y[k] = Math.max(0, Math.round((s[k] - o.simdi()) / 1000)); return y; }
    return { oyuncu: al(this.ben._.defter), sunucu: al(this.defter) };
  };

  /** ortam.op: öğrencinin oyuncusu op ise p.executeCommand komutu çalışır; değilse yetkisizdir. */
  var eskiKomut = T.Ortam.prototype.komut;
  T.Ortam.prototype.komut = function (yazi, kim) {
    if (!kim || kim !== this.ben || !(this.ayar_ || {}).op) return eskiKomut.call(this, yazi, kim);
    return eskiKomut.call(this, String(yazi).replace(/(^|\s)@[sp](?=\s|$)/g, '$1' + kim._.ad), null);
  };

  // ---- Denetimin elleri (denetim.js Deneme'ye ekler) ----

  Sistem.DENEME = Object.assign(Sistem.DENEME || {}, {
    /** Scriptin deposu düz nesne olarak: d.depo("oyun").rekor. Kodlu adımda ad yazılmaz. */
    depo: function (ad) { return depo(this.ortam, ad || this.ortam.scriptAd); },
    depoYaz: function (ad, v) { depo(this.ortam, ad); this.ortam.depolar[ad] = JSON.parse(JSON.stringify(v)); },
    /** REPL'e bir satır yazar, çıkan yazıyı düz verir. */
    repl: function (kod) { return this.sistem.repl(kod).cikti.replace(/§./g, ''); },
    /** Öğrencinin REPL'e yazdıklarını boş dünyada aynı sırayla yeniden çalıştırır; çıkan yazılar. */
    repller: function () { var s = this; return (this.k.yapilan || []).filter(function (y) { return /^repl:/.test(y); }).map(function (y) { return s.repl(y.slice(5)); }); },
    /** Panelde bir scripti değiştirip kaydeder; onu isteyenler yeniden yüklenmez. */
    betikYaz: function (ad, kod) { var k = this.k; k.scripts[ad] = kod; this.sistem.kur(k); },
    /** Scripti çalıştırır, hata olursa { satir, mesaj, dosya } verir; olmazsa null. */
    scriptHatasi: function (ad, fonksiyon) { return this.sistem.calistir(ad, fonksiyon, this.sistem.baglam(this.oyuncu)).hata; },
    /** Loglar panelinde öğrencinin son süzgeci ve onunla görünen satırlar. */
    logSuz: function () { var l = (this.k.yapilan || []).filter(function (y) { return /^logsuz:/.test(y); }); return l.length ? JSON.parse(l[l.length - 1].slice(7)) : null; },
    logGorunen: function () { var s = this.logSuz(); return S.logSuz(this.k.log || [], s || { duzey: ['ERROR', 'WARNING', 'INFO', 'DEBUG'], ara: '', harf: true }); },
    /** Sunucu klasöründe bir iş: d.sunucu("sunucu:deneme:baslat"). */
    sunucuYap: function (is) { S.yap(this.k, is); this.sistem.kur(this.k); },
    dosya: function (sunucu, yol) { var s = (this.k.sunucu || {})[sunucu], y = s && s.dosya[yol]; return y ? (y.zip ? y : S.oku(y) === undefined ? S.metin(y.ic) : S.oku(y)) : null; },
    konsolda: function (sunucu, re) { return this.k.sunucu[sunucu].konsol.some(function (y) { return re.test(y); }); },
    yetkisi: function (ad, izin) { return G.yetkisi(this.k, ad, izin); },
    butunluk: function (ad) { return G.butunluk(this.k)[ad]; }
  });

  return Sistem;
});
