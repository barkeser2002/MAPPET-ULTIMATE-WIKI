/* Mappet Bootcamp: görev denetimi.

   Derslerdeki ```denetim blokları burada çalışır. Her dene(...) boş bir dünyada
   öğrencinin kodunu çalıştırıp sonuca bakar; ekrandaki dünyaya dokunmaz.

       dene("Etiket", function (d) {
         d.calistir();
         d.olsun(d.gordu("merhaba"), "Sohbete merhaba yazmalı.");
       }, { can: 6 });                      // isteğe bağlı dünya ayarı

   Hem Web Worker'da (self.Denetim) hem Node'da (module.exports) çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = kur(require('./derleyici.js'), require('./taklit.js'), require('./uretim.js'), (require('./olay.js'), require('./betik.js'), require('./olcum.js')));
    ['./kap.js', './toplu.js', './isin.js', './boyut.js', './java.js', './ag.js', './gorunum.js', './ses.js', './uiyap.js', './athena.js', './savas.js', './arena.js'].forEach(function (f) { require(f); });      // kendini takan ekler; tarayıcıda isci.js yükler
  }
  else kok.Denetim = kur(kok.Derleyici, kok.Taklit, kok.Sistem);
})(typeof self !== 'undefined' ? self : this, function (D, T, Sistem) {
  'use strict';

  var YOK = { 'yazdı': 'yazmadı', 'yazıyor': 'yazmıyor', 'gördü': 'görmedi', 'çıktı': 'çıkmadı' };
  function Kaldi(neden) {
    this.denetim = true;
    // Boş sohbeti alıntılayan cümleleri düzeltir: '"" yazdı' yerine 'hiçbir şey yazmadı'.
    this.neden = String(neden).replace(/"(?:hiçbir şey)?" (yazdı|yazıyor|gördü|çıktı)/g, function (_, f) { return 'hiçbir şey ' + YOK[f]; });
  }

  /** Renk kodlarını atar. */
  function duz(s) { return String(s).replace(/§./g, ''); }

  /** Büyük küçük harfe, Türkçe harflere ve fazla boşluklara bakmadan karşılaştırmak için. */
  function sade(s) {
    return duz(s).replace(/İ/g, 'i').replace(/I/g, 'i').toLowerCase().replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g')
      .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/\s+/g, ' ').trim();
  }

  function hataYazisi(h) { return (h.dosya ? h.dosya + ' içinde ' : '') + (h.satir ? h.satir + '. satırda hata: ' : 'Hata: ') + h.mesaj.replace(/\.$/, '') + '. ' + h.aciklama; }

  function Deneme(kod, ayar) {
    this.ortam = new T.Ortam(ayar);
    if (ayar.kurulum) { this.k = JSON.parse(JSON.stringify(ayar.kurulum)); this.sistem = new Sistem(this.ortam, this.k); }
    var h = this.ortam.yukle(kod);
    if (h) throw new Kaldi(hataYazisi(h));
    this.oyuncu = this.ortam.ben;
    this.ben = this.ortam.ben._;
  }

  Deneme.prototype = {
    olsun: function (kosul, neden) { if (!kosul) throw new Kaldi(neden); },
    _bak: function (s) { if (s.hata) throw new Kaldi(hataYazisi(s.hata)); return s; },

    /** main'i (ya da verilen fonksiyonu) oyuncu olarak çalıştırır. */
    calistir: function (fonksiyon, deger) { return this._bak(this.ortam.tetikle(fonksiyon || 'main', this.oyuncu, deger)); },
    /** Oyuncu olmadan: konsol ya da komut bloğu. */
    konsol: function () { return this._bak(this.ortam.tetikle('main', null)); },
    /** Oyuncu olmayan bir varlıkla. */
    varlikla: function (tur) { return this._bak(this.ortam.tetikle('main', this.ortam.varlikEkle(tur || 'cow', 2, 64, 2))); },
    /** Sohbete yazar (player_chat). */
    yaz: function (mesaj, kim) { return this._bak(this.ortam.tetikle('main', kim || this.oyuncu, { message: mesaj })); },
    /** Hasar tetikleyicisi: subject hasar alan, object vuran. */
    vurus: function (alan, vuran, n) { return this._bak(this.ortam.tetikle('main', alan, { damage: n }, vuran)); },
    /** Ölüm tetikleyicisi (entity_death): subject ölen, object öldüren. */
    oldur: function (tur, vuran, ad) {
      var v = typeof tur === 'object' ? tur : this.ortam.varlikEkle(tur || 'zombie', 2, 64, 2);
      if (ad) v._.ad = ad;
      var s = this._bak(this.ortam.tetikle('main', v, { damageType: vuran === null ? 'fall' : 'player' }, vuran === undefined ? this.oyuncu : vuran));
      this.ortam.sil(v);
      return s;
    },
    varlik: function (tur, x, z) { return this.ortam.varlikEkle(tur, x === undefined ? 2 : x, 64, z === undefined ? 2 : z); },
    /** Saati n gün ileri alır (tick işlemez): günlük ödül denetimleri için. */
    gunAtla: function (n) { this.ortam.bas += (n || 1) * 86400000; },
    /** Mappet günlüğüne yazılanlar; duzey verilirse yalnız o düzey: "info", "warning", "error", "debug". */
    kayit: function (duzey) { return this.ortam.olaylar.filter(function (e) { return e.t === 'kayit' && (!duzey || e.duzey === duzey); }).map(function (e) { return e.yazi; }); },
    /** Bu Mappet emri kaç kez çağrıldı? d.cagri("getEntities") */
    cagri: function (ad) { return this.ortam.sayim[ad] || 0; },
    cagriSifirla: function () { this.ortam.sayim = {}; },
    /** Bir tick içinde en çok kaç blok değişti? */
    enCokBlok: function () { var s = {}, n = 0; this.olay('blok').forEach(function (e) { s[e.tick] = (s[e.tick] || 0) + 1; n = Math.max(n, s[e.tick]); }); return n; },
    komut: function () { return this.olay('komut').map(function (e) { return e.yazi; }); },

    // ---- Panel dersleri: d.k öğrencinin kurulumu, yöntemler onu boş dünyada dener ----

    /** Scripti /mp script exec gibi adıyla çalıştırır. */
    script: function (ad, fonksiyon) {
      var s = this.sistem.calistir(ad, fonksiyon, this.sistem.baglam(this.oyuncu));
      if (s.yok) throw new Kaldi('"' + ad + '" adında bir script yok. Adı harfi harfine aynı olmalı.');
      this._bak(s);
    },
    /** Dünyadaki n. Mappet bloğuna sağ ("sag") ya da sol ("sol") tıklar. */
    blokaTikla: function (el, n) {
      var b = (this.k.blocks || [])[n || 0];
      if (!b) throw new Kaldi('Dünyada tetikleyici bloğu yok.');
      return this.is({ tur: 'blok', x: b.x, y: b.y, z: b.z, el: el || 'sag' });
    },
    /** Öğrencinin yapacağı bir iş: { tur: "komut", yazi }, { tur: "giris" }, { tur: "sohbet", yazi }, { tur: "esya" }... */
    is: function (i) {
      var s = this.sistem.is(i), h = this.olay('scripthatasi')[0];
      if (h) throw new Kaldi('"' + h.ad + '" scriptinde ' + hataYazisi(h.hata));
      return s || {};
    },
    /** Oyuncuyu yürüterek bir noktaya götürür; oraya varamazsa false döner. */
    git: function (x, z) { var o = this.ortam, n = 0; o.rotaKur(x, z); while (o.rota && n++ < 420) this.bekle(1); this.bekle(4); return Math.hypot(this.ben.x - x, this.ben.z - z) < 0.6; },
    /** Yürütmeden, bir anda bir yere koyar. */
    isinla: function (x, z, y) { this.ben.x = x; this.ben.z = z; this.ben.y = y || 64; this.ben.vx = this.ben.vz = 0; this.bekle(4); },
    gece: function (evet) { this.ortam.zaman = evet === false ? 4000 : 16000; },
    /** Kurulumdaki n. bölge, yayıcı ya da başka tür blok. */
    mblok: function (id, n) { var b = (this.k.blocks || []).filter(function (x) { return x.id === id; })[n || 0]; if (!b) throw new Kaldi('Dünyada bu türden bir blok yok.'); return b; },
    /** Demir kapı açık mı? */
    kapiAcik: function (x, y, z) { return !!(this.ortam.blokAl(x, y, z)._.meta & 4); },
    /** Bu nokta n. bölgenin içinde mi? (oyuncu orada dursa) */
    bolgede: function (x, z, n) { return Sistem.icinde(this.mblok('region', n), x, 64.9, z); },
    /** Bir varlığın ya da koşullu modelin şu anki görünüşü (morph metni). */
    gorunum: function (n) { var b = this.mblok('condition_model', n); return this.sistem.modeller[this.k.blocks.indexOf(b)] || ''; },
    durum: function (ad, sunucu) { var v = (sunucu === false ? this.oyuncu._.defter : this.ortam.defter)._.d[ad]; return v === undefined ? null : v; },
    /** Öğrenci bunu yaptı mı? İşler "komut:/mp ...", "calistir:merhaba", "blok:sag" gibi yazılıdır. */
    yapti: function (re) { return (this.k.yapilan || []).some(function (y) { return re.test(y); }); },
    /** Öğrencinin yazdığı komutları boş dünyada aynı sırayla yeniden çalıştırır. */
    komutlar: function () { var s = this.sistem; (this.k.yapilan || []).forEach(function (y) { if (/^komut:/.test(y)) s.is({ tur: 'komut', yazi: y.slice(6) }); }); },
    // ---- NPC'ler ----
    /** Dünyadaki n. "id" NPC'si (id verilmezse herhangi biri) ya da null. */
    npc: function (id, n) { return this.npcler(id)[n || 0] || null; },
    npcler: function (id) { return this.ortam.varliklar.filter(function (v) { return v._.hal && (!id || v._.npc === id); }); },
    _npc: function (id) { var v = this.npc(id); if (!v) throw new Kaldi('Dünyada ' + (id ? '"' + id + '" adlı bir' : 'hiç') + ' NPC yok.'); return v; },
    /** Oyuncunun üstünde bu eşyadan kaç tane var? */
    oyuncudaki: function (id) { return this.ben.env._.y.reduce(function (n, e) { return e && e._.id === id ? n + e._.n : n; }, 0); },
    ver: function (id, n) { this.oyuncu.giveItem(T.esya(id, n || 1)); },
    /** Oyuncunun çantasını boşaltır: kurulumdaki eşyalar denetime karışmasın. */
    bosalt: function () { this.oyuncu.getInventory().clear(); },
    /** Paneldeki kaydın bir durumu (NpcState). */
    npcHal: function (id, durum) {
      var n = (this.k.npcs || {})[id], h = n && n.durumlar[durum || 'default'];
      if (!h) throw new Kaldi('Panelde "' + id + '" NPC\'sinin ' + (durum ? '"' + durum + '" durumu' : 'kaydı') + ' yok.');
      return h;
    },
    /** Dünyadakileri kaldırıp paneldeki kaydın bugünkü halinden yenisini doğurur. */
    tazeNpc: function (id, durum) {
      var o = this.ortam, h = this.npcHal(id, durum);
      this.npcler(id).forEach(function (v) { o.sil(v); });
      return this.sistem.npcDogur({ npc: id, durum: durum || 'default', hal: h, x: 0.5, y: 64, z: 3.5 });
    },
    /** NPC'ye boş elle sağ tıklar. */
    konus: function (id) { return this.is({ tur: 'npc', uuid: this._npc(id)._.uuid }); },
    /** Oyuncu vurur (7 hasar); kip: 1 yaratıcı. */
    vur: function (v, n) { this.ortam.hasar(v, n || 7, this.oyuncu); this.bekle(1); },
    // ---- Diyalog ----
    /** Diyaloğu açar ve ekranda görüneni verir: { metin, yanitlar: ["..."] } ya da null. */
    diyalog: function (id) { this.sistem.diyalogAc(this.oyuncu, id, this.sistem.baglam(this.oyuncu)); return this.konusma(); },
    konusma: function () { var g = this.ben.konusma; return g ? { metin: duz(g.metin), yanitlar: g.yanitlar.map(function (y) { return duz(y.metin); }), masa: g.masa, gorevler: g.gorevler && g.gorevler.liste } : null; },
    /** n. yanıtı (0'dan başlar) ya da metninde bu geçen yanıtı seçer. */
    yanitla: function (n) {
      var g = this.konusma(), i = typeof n === 'number' ? n : -1;
      if (typeof n === 'string' && g) g.yanitlar.forEach(function (y, j) { if (i < 0 && sade(y).indexOf(sade(n)) >= 0) i = j; });
      if (!g || i < 0 || i >= g.yanitlar.length) return null;
      this.sistem.yanitSec(this.oyuncu, i); return this.konusma();
    },
    // ---- Görev, fraksiyon, üretim ----
    /** Oyuncunun elindeki görev: { baslik, tamam, hedefler: [{ kalip, n, cok, tamam }] } ya da null. */
    gorev: function (id) { return this.sistem.gorevVar(this.oyuncu, id) ? this.sistem.gorevKarti(this.oyuncu, id) : null; },
    gorevAl: function (id) { var s = this.sistem.gorevAl(this.oyuncu, id); this.bekle(1); return s; },
    /** Öldürülmüş sayar: n tane tür (NPC için "mappet:npc", npc kimliğiyle). */
    oldurt: function (tur, n, npc) {
      for (var i = 0; i < (n || 1); i++) {
        var v = tur === 'mappet:npc' ? this.tazeNpc(npc) : this.ortam.varlikEkle(tur, 0.5, 64, 6);
        if (v._.hal) v._.hal.oldurulur = !(v._.hal.yenilmez = false);
        this.ortam.hasar(v, 9999, this.oyuncu);
      }
      this.bekle(2);
    },
    /** Yerden n eşya toplar; script ya da komutla verilenden farkı, "Anında" görevlere baktırmasıdır. */
    topla: function (id, n) { var o = this.ortam, v = o.varlikEkle('item', this.ben.x, this.ben.y + 0.3, this.ben.z); v._.esya = T.esya(id, n || 1); v._.dusen = o.tick - 20; this.bekle(4); },
    /** Zincirin bu kişiye sorulduğunda sunduğu: "koruyucu:sunulur" gibi satırlar. */
    zincir: function (id, kisi) { return this.sistem.zincirBak(id, this.oyuncu, kisi).map(function (x) { return x.id + ':' + x.durum; }); },
    /** Görev ekranındaki düğme: "kabul" ya da "bitir" hangi durumdaysa o. */
    gorevDugme: function (id) { var s = this.sistem.is({ tur: 'gorev', id: id }); this.bekle(1); return s; },
    taraf: function (id) { return this.sistem.taraf(this.oyuncu, id); },
    tarafPuani: function (id) { return this.sistem.tarafVar(this.oyuncu, id) ? this.sistem.tarafPuani(this.oyuncu, id) : null; },
    /** Masayı açar: { tarif: [{ baslik, kategori, yeter }] } ya da null. */
    masa: function (id) { return this.sistem.masaAc(this.oyuncu, id); },
    uret: function (baslik) {
      var m = this.sistem.masaGoster(this.oyuncu), t = m && m.tarif.filter(function (x) { return typeof baslik === 'number' ? x.no === baslik : sade(x.baslik) === sade(baslik); })[0];
      var s = !!t && this.sistem.uret(this.oyuncu, t.no); this.bekle(1); return s;
    },
    /** Özel adlı eşya verir. */
    verAdli: function (id, ad, n) { this.oyuncu.giveItem(Sistem.esya({ id: id, n: n || 1, ad: ad })); },
    puan: function (ad, sunucu) { return (sunucu ? this.ortam.defter : this.oyuncu._.defter).getNumber(ad); },

    blok: function (x, y, z) { return this.ortam.blokAl(x, y, z)._.id; },
    bekle: function (tick) {
      this.ortam.ilerle(tick);
      if (this.ortam.zamanlanmisHata) throw new Kaldi('Zamanlanmış işte ' + hataYazisi(this.ortam.zamanlanmisHata));
    },
    baskasi: function (ad, x, y, z) { return this.ortam.oyuncu(ad, x, y, z); },
    cik: function (p) { this.ortam.sil(p || this.oyuncu); },
    /** Öğrencinin yazdığı bir fonksiyonu çağırıp cevabını alır. */
    fonk: function (ad) {
      if (!this.ortam.script.varMi(ad)) throw new Kaldi('"' + ad + '" adında bir fonksiyon bulunamadı. Adını harfi harfine aynı yaz.');
      try { return (this._son = { ad: ad, v: this.ortam.script.deger(ad, Array.prototype.slice.call(arguments, 1)) }).v; } catch (e) {
        if (e.bilgi) throw new Kaldi(hataYazisi(e.bilgi));
        throw e;
      }
    },

    /** Öğrencinin en dıştaki değişkenini okur, değiştirir: d.al("SURE"), d.ata("SURE", 5) */
    al: function (ad) { var v = this.ortam.script.degisken(ad); if (v === null || v === undefined) this._eksik = ad; return v; },
    ata: function (ad, deger) { return this.ortam.script.degisken('(' + ad + ' = ' + JSON.stringify(deger) + ')'); },

    _liste: function (t, kim) {
      var u = (kim || this.oyuncu)._.uuid;
      return this.ortam.olaylar.filter(function (e) { return e.t === t && (e.kim === u || e.kim === null); });
    },
    sohbet: function (kim) { return this._liste('sohbet', kim).map(function (e) { return e.yazi; }); },
    aksiyon: function (kim) { return this._liste('aksiyon', kim).map(function (e) { return e.yazi; }); },
    baslik: function (kim) { return this._liste('baslik', kim).map(function (e) { return e.yazi; }); },
    altbaslik: function (kim) { return this._liste('altbaslik', kim).map(function (e) { return e.yazi; }); },
    ses: function (kim) { return this._liste('ses', kim).map(function (e) { return e.ad; }); },
    olay: function (t) { return this.ortam.olaylar.filter(function (e) { return e.t === t; }); },
    temizle: function () { this.ortam.olaylar.length = 0; },
    /** getEntities listesi oyuncuyla başlamaz; oyunda da sıra belli değildir. continue yerine return yazanı yakalar. */
    karistir: function () { var o = this.ortam; o.hepsi = function () { return o.varliklar.concat(o.oyuncular); }; },
    /** Bundan sonra Math.random() hep bu sayıyı verir (0 ile 1 arası). dene bitince eskisine döner. */
    sans: function (v) { Math.random = this.ortam.rastgele = function () { return v; }; },

    /** Sohbette bu metin geçti mi? Yazı ya da düzenli ifade (düz, küçük harfli, Türkçe harfsiz metinde aranır). */
    gordu: function (ne, kim) { return this.sohbet(kim).some(function (m) { return uyar(m, ne); }); },
    /** Sohbet, aksiyon çubuğu, başlık ya da alt başlıkta. */
    ekranda: function (ne, kim) {
      return this.sohbet(kim).concat(this.aksiyon(kim), this.baslik(kim), this.altbaslik(kim)).some(function (m) { return uyar(m, ne); });
    },
    sonMesaj: function (kim) { var l = this.sohbet(kim); return l.length ? duz(l[l.length - 1]) : ''; },
    /** Oyuncunun üstündeki eşya sayısı. */
    esya: function (id) {
      id = id && T.kisa(id);
      return this.ben.env._.y.reduce(function (n, e) { return n + (e && (!id || e._.id === id) ? e._.n : 0); }, 0);
    }
  };

  // betik.js ve öteki ekler kendi denetim yöntemlerini Sistem.DENEME'ye yazar.
  for (var ek in Sistem.DENEME || {}) Deneme.prototype[ek] = Sistem.DENEME[ek];

  function uyar(m, ne) { m = sade(m); return ne instanceof RegExp ? ne.test(m) : m.indexOf(sade(ne)) >= 0; }

  /** Kodun yazısı hakkında sorular: hangi yapıyı kullanmış. */
  function KodBilgisi(metin, agac) {
    this.metin = metin;
    this.agac = agac;
    // Yorumları at: tırnak içleri kalır.
    this.temiz = metin.replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, function (m) { return m[0] === '/' ? ' ' : m; });
  }
  KodBilgisi.prototype = {
    say: function (tur) { var n = 0; D.gez(this.agac, function (d) { if (d.type === tur) n++; }); return n; },
    dongu: function () { return this.say('ForStatement') + this.say('WhileStatement') + this.say('ForInStatement') + this.cagri('forEach'); },
    /** Bu adla kaç çağrı var: p.send(...) için "send", topla(...) için "topla" */
    cagri: function (ad) {
      var n = 0;
      D.gez(this.agac, function (d) {
        if (d.type === 'CallExpression' && ((d.callee.type === 'Identifier' && d.callee.name === ad) ||
          (d.callee.type === 'MemberExpression' && !d.callee.computed && d.callee.property.name === ad))) n++;
      });
      return n;
    },
    fonksiyonlar: function () {
      var l = [];
      D.gez(this.agac, function (d) { if (d.type === 'FunctionDeclaration') l.push(d.id.name); });
      return l;
    },
    degisken: function (ad) {
      var var_ = false;
      D.gez(this.agac, function (d) { if (d.type === 'VariableDeclarator' && d.id.name === ad) var_ = true; });
      return var_;
    },
    geciyor: function (re) { return re.test(this.temiz); }
  };

  function turu(v) { return v === null ? 'boş (null)' : Array.isArray(v) ? v.length + ' elemanlı bir dizi' : { number: 'bir sayı: ' + v, string: 'bir yazı: "' + v + '"', boolean: String(v), 'function': 'bir fonksiyon' }[typeof v] || 'bir nesne'; }

  /** Denetim, öğrencinin beklenmedik değeri yüzünden yarıda kaldıysa ne olduğunu söyler. */
  function yarida(d, e) {
    if (e && e.bilgi) return hataYazisi(e.bilgi);
    var m = e instanceof ReferenceError && /(?:^(\S+) is not defined|variable: (\S+))$/.exec(e.message), ad = m && (m[1] || m[2]);
    if (ad) return hataYazisi({ mesaj: ad + ' is not defined', aciklama: '"' + ad + '" kullanıldığı fonksiyonun içinde bilinmiyor, başka bir fonksiyonun kutusu olabilir. Çağırırken parantez içinde yolla.' });
    var s = d && d._son;
    if (d && d._eksik) return '"' + d._eksik + '" adındaki kutu kodunda yok ya da boş. Hazır gelen kutuların adını değiştirme: denetim onlara bakıyor.';
    if (s && s.v === undefined) return s.ad + ' cevap vermedi (undefined). Sonucu geri veren return satırı eksik olabilir.';
    if (s) return s.ad + ' fonksiyonunun cevabı ' + turu(s.v) + '. Görevin istediği türde bir cevap değil ya da içinde eksik bir şey var.';
    return 'Kodun beklenmeyen bir değer üretti ve sonucu ölçülemedi. Unutulmuş bir parantez, eksik bir satır ya da yazıyla toplanmış bir sayı olabilir.';
  }

  /** Bütün denetimleri çalıştırır: { hata, sonuc: [{ etiket, gecti, neden }] } */
  function denetle(kod, kaynak, ayar) {
    var sonuc = [];
    var a = D.ayristir(kod);
    if (a.hata) return { hata: a.hata, sonuc: null };
    var bilgi = new KodBilgisi(kod, a.agac);
    function dene(etiket, f, dunya) {
      var s = { etiket: etiket, gecti: true, neden: '' }, eski = Math.random, d;
      try {
        d = new Deneme(kod, Object.assign({}, ayar, dunya || {}));
        f(d, bilgi);
        // Panel derslerinde olaydan çalışan scriptin hatası denetimi durdurmaz; sonuç doğru görünse de adım geçmez.
        var h = d.sistem && !d.hataBekleniyor && d.olay('scripthatasi')[0];
        if (h) throw new Kaldi('"' + h.ad + '" scriptinde ' + hataYazisi(h.hata));
      } catch (e) {
        s.gecti = false;
        if (e && e.denetim) s.neden = e.neden; else { s.neden = yarida(d, e); s.ic = String(e && (e.stack || e.message) || e); }
      } finally { Math.random = eski; }
      sonuc.push(s);
    }
    new Function('dene', 'duz', 'sade', kaynak)(dene, duz, sade);
    return { hata: null, sonuc: sonuc };
  }

  return { denetle: denetle, duz: duz, sade: sade, Deneme: Deneme, Kaldi: Kaldi };
});
