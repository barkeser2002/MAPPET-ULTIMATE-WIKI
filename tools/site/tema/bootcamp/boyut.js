/* Mappet Bootcamp: boyutlar (Mappet dimensions).

   Kurallar DimensionRegistry'nin kurallarıdır: teleportToDimension olmayan, kapalı ya da kimliği ayrılmış boyutta false
   döner; başka boyuttan gelirken eski yeri tek bir "dönüş yeri" olarak saklar ve öncekinin üstüne yazar; teleportBack o
   yeri kullanıp siler; oyuncu ölünce dönüş yeri de gider. c.getWorld() olay başladığında seçilen dünyadır, ışınlanınca değişmez.

     ortam: { "boyutlar": { "zindan": { "kimlik": 7, "uretec": "void", "x": 0, "y": 65, "z": 0, "doldur": [["stonebrick", -4,64,-4, 4,64,4]] } },
              "nerede": "zindan",                 // oyuncu orada başlar (dönüş yeri olmadan)
              "donus": [0.5, 64, 6.5] }           // "nerede" ile: kayıtlı dönüş yeri

   Boyutu olan derste ana dünya da öteki dünyalar da kendi bloklarını, kaplarını ve varlıklarını taşır (dunyaKur).
   kap.js'e takılır. Hem Web Worker'da hem Node'da çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) { require('./kap.js'); module.exports = kur(require('./taklit.js'), require('./denetim.js'), require('./kayit.js'), require('./mappet.js')); }
  else kok.Boyut = kur(kok.Taklit, kok.Denetim, kok.Kayit, kok.Sistem);
})(typeof self !== 'undefined' ? self : this, function (T, Denetim, K, Sistem) {
  'use strict';

  var A = T.arac, O = T.Ortam.prototype, P = A.Oyuncu, W = A.Dunya, hataAt = A.hataAt, yeni = A.yeni;
  function no(v) { return v._.boyut || 0; }

  // ---- Tanımlar: paneldeki kayıt (k.dimensions) ya da ortam.boyutlar ----

  O.boyutTanimlari = function () {
    var p = this.sistem && this.sistem.k && this.sistem.k.dimensions, s = {}, ad;
    for (ad in p || this.boyutAyar || {}) s[ad] = K.doldur(K.kopya((p || this.boyutAyar)[ad]), K.boyut());
    K.boyutKimlik(s);
    return s;
  };
  O.boyutTanim = function (ad) { var s = this.boyutTanimlari(); ad = String(ad); return Object.prototype.hasOwnProperty.call(s, ad) ? s[ad] : null; };
  /** Bu numarayı taşıyan ilk etkin boyutun adı; ana dünyada ''. */
  O.boyutAdi = function (n) { var s = this.boyutTanimlari(); return n ? Object.keys(s).sort().filter(function (a) { return s[a].etkin && s[a].kimlik === n; })[0] || '' : ''; };
  function acilir(t) { return !!t && t.etkin && t.kimlik !== -1 && t.kimlik !== 0 && t.kimlik !== 1; }

  // ---- Dünyalar ----

  /** Bir boyutun kendi dünyası: ana ortamın üstünde durur, yalnız blokları, kapları ve varlıkları ayrıdır. */
  function dunyaKur(o, n) {
    var w = Object.create(o), ayri = { bloklar: 1, kaplar: 1, dunya: 1, boyutlu: 1, boyutNo: 1, kok: 1, bos: 1 };
    Object.keys(o).forEach(function (k) { if (!ayri[k]) Object.defineProperty(w, k, { enumerable: true, configurable: true, get: function () { return o[k]; }, set: function (v) { o[k] = v; } }); });
    var ad = o.boyutAdi(n), t = ad ? o.boyutTanim(ad) : null;
    w.boyutNo = n; w.kok = o; w.bloklar = n ? {} : o.bloklar; w.kaplar = n ? {} : o.kaplar;
    w.bos = n !== 0 && (!t || t.uretec === 'void');
    w.hepsi = function () { return o.hepsi().filter(function (v) { return no(v) === n; }); };
    w.varlikEkle = function (tur, x, y, z) { var v = o.varlikEkle(tur, x, y, z); v._.boyut = n; return v; };
    w.yay = function (e) { if (/^(blok|parcacik|patlama|cizgi)$/.test(e.t) && no(o.ben) !== n) e = Object.assign({}, e, { t: 'uzakta', tur: e.t, boyut: n }); o.yay(e); };
    w.dunyaNesne = yeni(W, { o: w });
    ((t && t.doldur) || []).forEach(function (d) {
      for (var x = Math.min(d[1], d[4]); x <= Math.max(d[1], d[4]); x++) for (var y = Math.min(d[2], d[5]); y <= Math.max(d[2], d[5]); y++) for (var z = Math.min(d[3], d[6]); z <= Math.max(d[3], d[6]); z++) w.bloklar[[x, y, z]] = T.hamBlok(d[0], d[7] || 0);
    });
    return w;
  }
  O.boyutOrtami = function (n) { var o = this.kok || this; return o.boyutlar[n] || (o.boyutlar[n] = dunyaKur(o, n)); };
  O.boyutluYap = function () {
    var o = this.kok || this;
    if (o.boyutlu) return;
    o.boyutlu = true;
    Object.defineProperty(o, 'dunya', { configurable: true, enumerable: true, get: function () { return o.boyutOrtami(0).dunyaNesne; } });
  };
  /** Doğma platformu her girişte yeniden konur ve üstündeki iki blok boşaltılır. */
  function platform(w, t) {
    if (!t.platform) return;
    var x = Math.floor(t.x), y = Math.max(1, Math.floor(t.y)), z = Math.floor(t.z);
    for (var a = -2; a <= 2; a++) for (var b = -2; b <= 2; b++) [[-1, 'stone'], [0, 'air'], [1, 'air']].forEach(function (k) {
      if (w.blokAl(x + a, y + k[0], z + b)._.id !== k[1]) { w.bloklar[[x + a, y + k[0], z + b]] = T.hamBlok(k[1]); w.blokSurum++; }
    });
  }
  O.boyutAc = function (ad) {
    var t = this.boyutTanim(String(ad).trim());
    if (!acilir(t)) return null;
    this.boyutluYap();
    var w = this.boyutOrtami(t.kimlik);
    platform(w, t);
    return w;
  };

  // Ana ortamdan sorulan blok, oyuncunun bulunduğu dünyanın bloğudur (tıklama, denetim); dünyalar kendi bloklarına bakar.
  function kendi(o, v) { return o.boyutlu && o.boyutNo === undefined ? o.boyutOrtami(no(v || o.ben)) : o; }
  var eskiAl = O.blokAl, eskiKoy = O.blokKoy, eskiYuru = O.yuru, eskiHareket = O.hareket, eskiAnlik = O.anlik, eskiOldu = O.oldu, eskiOlay = O.olay, eskiKim = O.kimildiyor;
  O.blokAl = function (x, y, z) { var w = kendi(this); return w.bos ? w.bloklar[[x, y, z]] || T.hamBlok('air') : eskiAl.call(w, x, y, z); };
  O.blokKoy = function (b, x, y, z) { return eskiKoy.call(kendi(this), b, x, y, z); };
  O.yuru = function (g) { return eskiYuru.call(kendi(this), g); };
  O.hareket = function (v) { return eskiHareket.call(kendi(this, v), v); };
  O.anlik = function (bilinen) {
    var w = kendi(this), d = eskiAnlik.call(w, bilinen), n = no(this.ben), ad = this.boyutAdi(n);
    d.boyut = n ? { no: n, ad: ad, baslik: ad && this.boyutTanim(ad).baslik || ad, bos: !!w.bos } : null;
    return d;
  };
  O.kimildiyor = function () {
    if (!this.boyutlu) return eskiKim.call(this);
    var self = this;
    return this.kuyruk.length > 0 || this.kapanacak.length > 0 || this.hepsi().some(function (v) { var h = v._; return h.vy || h.vx || h.vz || h.yan > 0 || h.y > kendi(self, v).zemin(h.x, h.y, h.z) + 0.001; });
  };

  // ---- Geçiş ----

  function tasi(o, p, n, x, y, z, yaw, pitch) {
    var h = p._, once = no(p);
    h.boyut = n; h.x = x; h.y = y; h.z = z; h.vx = h.vy = h.vz = h.dusus = 0;
    if (yaw !== undefined) h.yaw = yaw;
    if (pitch !== undefined) h.pitch = pitch;
    if (p === o.ben || h === o.ben._) { o.acikKap = null; o.rota = null; }
    o.blokSurum++; o.kirli = true;
    if (once === n) return;
    o.yay({ t: 'boyut', kim: h.uuid, once: once, simdi: n });
    // Aynı noktaya gelen oyuncular birbirini iter; burada öteki oyuncu yana kayar ki gözünün içinde durmasın.
    o.oyuncular.forEach(function (q) { var k = q._; if (h !== k && no(q) === n && Math.hypot(k.x - h.x, k.z - h.z) < 0.5) { var g = k === o.ben._ ? h : k; g.x += 1.2; g.z += 1.6; } });
    var s = o.sistem, a = o.boyutAdi(once), b = o.boyutAdi(n), t;
    function tetik(ad, alan, ek) { t = ad && o.boyutTanim(ad); if (s && t && (t[alan] || []).length) s.tetik(t[alan], s.baglam(p, null, Object.assign({ dimension_from_id: once, dimension_to_id: n, dimension_from_mappet: a, dimension_to_mappet: b }, ek)), 'dimensions/' + ad); }
    tetik(a, 'cikis');
    if (o.sunucuOlayi) o.sunucuOlayi('player_dimension_change', p, null, { from: once, to: n });
    if (b) {
      var iz = 'mappet.dimension.visited.' + b;
      if (!h.defter._.d[iz]) { h.defter._.d[iz] = 1; tetik(b, 'ilkGiris', { dimension_first_enter: 1 }); }
      tetik(b, 'giris');
    }
  }
  function kok(p) { return p._.o.kok || p._.o; }

  P.teleportToDimension = function (ad) {
    var o = kok(this), w = o.boyutAc(ad), t = w && o.boyutTanim(String(ad)), h = this._;
    if (!t) return false;
    // Tek dönüş yeri vardır: boyuttan boyuta geçerken öncekinin üstüne yazılır.
    if (no(this) !== t.kimlik) h.donus = { boyut: no(this), x: h.x, y: h.y, z: h.z, yaw: h.yaw, pitch: h.pitch };
    tasi(o, this, t.kimlik, Math.floor(t.x) + 0.5, Math.max(1, Math.floor(t.y)), Math.floor(t.z) + 0.5, t.yaw || 0);
    return true;
  };
  P.teleportToOverworld = function () { var o = kok(this); tasi(o, this, 0, 0.5, 64, 0.5); return true; };
  P.hasDimensionReturnPoint = function () { return !!this._.donus; };
  P.teleportBack = function () {
    var d = this._.donus;
    if (!d) return false;
    this._.donus = null;
    tasi(kok(this), this, d.boyut, d.x, d.y, d.z, d.yaw, d.pitch);
    return true;
  };
  A.Varlik.getDimension = function () { return no(this); };
  A.Varlik.setDimension = function (n) {
    n = Math.trunc(A.sayi(n, 'setDimension'));
    if (n === no(this)) return;
    if (n < -1 || n > 1) hataAt('java.lang.IllegalArgumentException: Dimension must be -1 (Nether), 0 (Overworld), or 1 (End).', 'setDimension yalnız Minecraft\'ın üç dünyasını bilir. Mappet boyutuna adıyla gidilir: p.teleportToDimension("zindan").');
    var o = kok(this); o.boyutluYap(); tasi(o, this, n, this._.x, this._.y, this._.z);
  };
  A.Varlik.getWorld = function () { var o = kok(this); return o.boyutlu ? o.boyutOrtami(no(this)).dunyaNesne : o.dunya; };
  W.getDimensionId = function () { return this._.o.boyutNo || 0; };
  W.getMappetDimensionId = function () { return this._.o.boyutAdi(this._.o.boyutNo || 0); };

  // Olayın dünyası baştan bellidir; scheduleScript ile kurulan işler de o dünyayı taşır (taklit.js, birTick).
  O.olay = function (ozne) { var c = eskiOlay.apply(this, arguments); c._.boyut = ozne === undefined || ozne === null ? 0 : no(ozne); return c; };
  A.Olay.getWorld = function () { var o = this._.o; return o.boyutlu ? o.boyutOrtami(this._.boyut || 0).dunyaNesne : o.dunya; };
  var S = A.Sunucu;
  S.getWorld = function (x) {
    var o = this._.o, w;
    if (typeof x === 'string') { w = o.boyutAc(x); return w ? w.dunyaNesne : null; }
    if (!x) return o.dunya;
    if (x !== -1 && x !== 1 && !o.boyutAdi(x)) hataAt('java.lang.NullPointerException', x + ' numaralı bir dünya kayıtlı değil. Mappet boyutunu adıyla iste: c.getServer().getWorld("zindan").');
    o.boyutluYap(); return o.boyutOrtami(x).dunyaNesne;
  };
  S.hasMappetDimension = function (ad) { return !!this._.o.boyutTanim(String(ad).trim()); };
  S.getMappetDimensionIds = function () { return new A.JavaListe(Object.keys(this._.o.boyutTanimlari()).sort()); };
  S.initializeDimension = function (ad) { return !!this._.o.boyutAc(ad); };

  // ---- Ölüm: dönüş yeri silinir; boyutta yeniden doğuluyorsa oyuncu orada kalır ----

  O.oldu = function (v, vuran) {
    var n = no(v), h = v._, yer = [h.x, h.y, h.z], ad = n ? this.boyutAdi(n) : '', t = ad && this.boyutTanim(ad), self = this;
    if (!v.isPlayer() || !this.boyutlu) return eskiOldu.apply(this, arguments);
    eskiOldu.apply(this, arguments);
    if (h.can <= 0) return;
    h.donus = null;
    if (t && !(t.koruGecersiz && t.koru)) h.env._.y.forEach(function (e, i) { if (!e) return; h.env._.y[i] = null; var d = self.boyutOrtami(n).varlikEkle('item', yer[0], Math.max(yer[1], 0), yer[2]); d._.esya = e; d._.dusen = self.tick; });
    if (t && t.dogulur) { h.x = Math.floor(t.x) + 0.5; h.y = Math.max(1, t.y); h.z = Math.floor(t.z) + 0.5; } else h.boyut = 0;
    this.blokSurum++; this.kirli = true;
    if (t && h.boyut === n && this.sistem && (t.yenidenDogma || []).length) this.sistem.tetik(t.yenidenDogma, this.sistem.baglam(v, null, { dimension_respawn: 1 }), 'dimensions/' + ad);
  };

  T.KUR.push(function (o, ayar) {
    var h = o.ben._, t;
    o.boyutlar = {}; o.boyutAyar = ayar.boyutlar || null; o.kok = null; o.boyutNo = undefined; o.boyutlu = false;
    if (!ayar.boyutlar) return;
    o.boyutluYap();
    if (ayar.nerede && (t = o.boyutTanim(ayar.nerede))) {
      h.boyut = t.kimlik; h.x = Math.floor(t.x) + 0.5; h.y = t.y; h.z = Math.floor(t.z) + 0.5;
      if (ayar.donus) h.donus = { boyut: 0, x: ayar.donus[0], y: ayar.donus[1], z: ayar.donus[2], yaw: 0, pitch: 0 };
    }
  });

  // ---- /mp dimension: cevapları oyunda da İngilizcedir ----

  function oyuncuBul(s, a, kim, yanlis) {
    var h = a ? s.hedefBul(a, kim) : { ozne: kim };
    if (h && h.ozne && h.ozne.isPlayer()) return h.ozne;
    yanlis(a ? '"' + a + '" oyuncusu bulunamadı' : 'Kimin gideceğini yaz: bu komutu bir oyuncu yazmadı.');
    return null;
  }
  Sistem.KOMUT.dimension = {
    create: {
      en: 1, kullanim: '<ad> [void|flat|overworld|layered]', yap: function (a, kim, yanlis) {
        if (!/^[a-zA-Z0-9_-]{1,48}$/.test(a[0]) || a[1] && !/^(void|flat|overworld|layered)$/i.test(a[1]))
          return yanlis('Kullanım: /mp dimension create <ad> [void|flat|overworld|layered]. Adda yalnız İngilizce harf, rakam, - ve _ olur.');
        if (this.o.boyutTanim(a[0])) return yanlis('"' + a[0] + '" adında bir dünya zaten var');
        return yanlis('Gerçek oyunda bu komut "' + a[0] + '" dünyasını açar. Bu sayfada boyutu Boyutlar bölümünden kur.');
      }
    },
    init: {
      en: 1, kullanim: '<boyut>', yap: function (a) {
        if (!this.o.boyutTanim(a[0])) { this.bildir('Dimension definition "' + a[0] + '" is missing.'); return 0; }
        var w = this.o.boyutAc(a[0]);
        this.bildir(w ? 'Initialized dimension "' + a[0] + '".' : 'Couldn\'t initialize dimension "' + a[0] + '" right now.'); return w ? 1 : 0;
      }
    },
    tp: {
      en: 2, kullanim: '<hedef> <boyut>', yap: function (a, kim, yanlis) {
        var p = oyuncuBul(this, a[0], kim, yanlis), oldu;
        if (!p) return 0;
        if (!this.o.boyutTanim(a[1])) { this.bildir('Dimension definition "' + a[1] + '" is missing.'); return 0; }
        oldu = p.teleportToDimension(a[1]);
        this.bildir((oldu ? 'Teleported ' : 'Couldn\'t teleport ') + p.getName() + ' to dimension "' + a[1] + '".'); return oldu ? 1 : 0;
      }
    },
    overworld: {
      en: 0, kullanim: '[hedef]', yap: function (a, kim, yanlis) {
        var p = oyuncuBul(this, a[0], kim, yanlis);
        if (!p) return 0;
        p.teleportToOverworld(); this.bildir('Sent ' + p.getName() + ' to the overworld.'); return 1;
      }
    },
    back: {
      en: 0, kullanim: '[hedef]', yap: function (a, kim, yanlis) {
        var p = oyuncuBul(this, a[0], kim, yanlis);
        if (!p) return 0;
        if (!p.hasDimensionReturnPoint()) { this.bildir(p.getName() + ' has no saved return point yet.'); return 0; }
        p.teleportBack(); this.bildir('Returned ' + p.getName() + ' to the last saved position.'); return 1;
      }
    }
  };
  Sistem.TAMAMLA['<boyut>'] = 'dimensions';

  // ---- Denetim ----

  var De = Denetim.Deneme.prototype;
  /** Oyuncunun bulunduğu Mappet boyutunun adı; ana dünyada ''. */
  De.boyut = function (kim) { return this.ortam.boyutAdi(no(kim || this.oyuncu)); };
  /** Bir boyuttaki varlıkların sayısı: d.boyutta("zombie", "zindan"); ana dünya için "" */
  De.boyutta = function (tur, ad) { var t = ad ? this.ortam.boyutTanim(ad) : null, n = t ? t.kimlik : 0; return this.ortam.varliklar.filter(function (v) { return v._.tur === tur && no(v) === n; }).length; };
  /** Oyuncu ölür ve yeniden doğar. */
  De.ol = function (kim) { this.ortam.oldu(kim || this.oyuncu, null); };
  De.boyutBlok = function (ad, x, y, z) { var t = ad ? this.ortam.boyutTanim(ad) : { kimlik: 0 }; return this.ortam.boyutOrtami(t.kimlik).blokAl(x, y, z)._.id; };

  return { no: no };
});
