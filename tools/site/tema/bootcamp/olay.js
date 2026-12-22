/* Mappet Bootcamp: olaylar ve fonksiyonlar. Düğümlerle kurulan grafikleri taklit dünyada yürütür.

   events:    { sandik: { ana: 1, dugum: [{ no: 1, tur: "kosul", x, y, ... }], bag: [[1, 2], [1, 3]] } }
   functions: { odul: { ana, dugum, bag, aciklama, girdiler: "seviye", ciktilar: "altın", test: "{seviye:5}", saf, eylem } }

   Kurallar Mappet'in düğüm sınıflarındaki gibidir: düğüm -1 derse kol durur, 0 derse bütün çocuklar
   bağlandıkları sırayla çalışır, n derse yalnız n. çocuk. Çalışan her düğüm için { t: "dugum" } olayı
   yayılır; mpanel-olay.js bunları oyunun köşesindeki küçük haritada sırayla yakar.
   Hem Web Worker'da hem Node'da çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./diyalog.js'), require('./kayit.js'), require('./taklit.js'), require('./kosul.js'));
  else kur(kok.Sistem, kok.Kayit, kok.Taklit, kok.Kosul);
})(typeof self !== 'undefined' ? self : this, function (Sistem, K, T, Kosul) {
  'use strict';

  var P = Sistem.prototype, D = Sistem.DUGUM, EN_COK = 10000, DERIN = 256, FONK_DERIN = 64, CATAL = 256;

  // ---- Komutlar: @s ve Minecraft'ın yazı komutları ----

  // Tetikleyicideki komutu özne adına Mappet çalıştırır: @s öznedir. Fonksiyondan çalışan komutun öznesi yoktur.
  var eskiKomut = P.komut;
  P.komut = function (yazi, kim, yetkili) {
    yazi = String(yazi);
    if (kim && kim.isPlayer && kim.isPlayer() && !/^\/?\s*mp\s/.test(yazi)) yazi = yazi.replace(/(^|\s)@s(?=\s|$)/g, '$1' + kim._.ad);
    return eskiKomut.call(this, yazi, kim, yetkili);
  };
  var O = T.Ortam.prototype, eskiO = O.komut;
  function metni(s) { try { var j = JSON.parse(s); return [].concat(j).map(function (p) { return typeof p === 'string' ? p : String(p.text || ''); }).join(''); } catch (e) { return null; } }
  O.komut = function (yazi, kim) {
    var p = String(yazi).replace(/^\//, '').split(/\s+/), self = this, l, m;
    if (kim || !(p[0] === 'tellraw' || p[0] === 'title' && /^(actionbar|subtitle)$/.test(p[2]))) return eskiO.call(this, yazi, kim);
    l = p[1] === '@a' ? this.oyuncular.slice() : p[1] === '@p' || p[1] === '@r' ? this.oyuncular.slice(0, 1) : [this.sunucu.getPlayer(p[1] || '')].filter(Boolean);
    m = metni(p.slice(p[0] === 'tellraw' ? 2 : 3).join(' '));
    if (m === null) l = [];      // bozuk JSON: komut hiçbir şey göstermez
    l.forEach(function (o) { if (p[0] === 'tellraw') self.sohbet(o, m, true); else self.yay({ t: p[2] === 'subtitle' ? 'altbaslik' : 'aksiyon', kim: o._.uuid, yazi: m }); });
    this.yay({ t: 'komut', yazi: String(yazi).replace(/^\//, ''), sonuc: l.length, bilinen: true });
    return l.length;
  };

  // ---- Değerler ----

  /** İfade kutusu: sayı, bir değişkenin adı ya da bir ifade. Anlaşılmayan ifade sessizce 0 olur. */
  function coz(s, c, metin) {
    metin = String(metin === undefined ? '' : metin);
    if (/^-?\d+(\.\d+)?$/.test(metin)) return Number(metin);
    if (/^[A-Za-z_]\w*$/.test(metin) && c.b.deger[metin] !== undefined && c.b.deger[metin] !== null) return c.b.deger[metin];
    var dolu = {}, y;
    for (var a in c.b.deger) if (c.b.deger[a] !== null && c.b.deger[a] !== undefined) dolu[a] = c.b.deger[a];      // boş değişken, tanınmayan ad sayılır
    y = metin.trim() ? Kosul.ifade(metin, { s: s, ozne: c.b.ozne, nesne: c.b.nesne, deger: dolu }) : { deger: 0 };
    if (y.neden) s.not('"' + c.id + '" içinde bir ifade okunamadı, 0 sayıldı: ' + metin + ' (' + y.neden + '). Gerçek Mappet bunu oyunda söylemez.');
    return y.deger;
  }
  function girdi(s, c, ifadeMi, metin) {
    if (ifadeMi) return coz(s, c, metin);
    if (metin && c.b.deger[metin] !== undefined && c.b.deger[metin] !== null) return c.b.deger[metin];
    return s.doldur(metin || '', c.b);
  }
  function sayi(v) { return typeof v === 'number' ? v : typeof v === 'boolean' ? Number(v) : typeof v === 'string' && v.trim() !== '' && !isNaN(Number(v)) ? Number(v) : 0; }
  function dogru(v) { return v === null || v === undefined ? false : typeof v === 'string' ? Kosul.dogru(v) : typeof v === 'object' ? true : !!v; }
  function nbtMetni(v) { return v && v.d ? '{' + Object.keys(v.d).map(function (a) { return a + ':' + nbtMetni(v.d[a]); }).join(',') + '}' : Array.isArray(v) ? '[' + v.map(nbtMetni).join(',') + ']' : typeof v === 'string' ? '"' + v + '"' : metin(v); }
  function metin(v) { return v === null || v === undefined ? '' : typeof v === 'number' ? (v % 1 ? String(v) : v.toFixed(1)) : Array.isArray(v) ? '[' + v.map(metin).join(', ') + ']' : v.d ? nbtMetni(v) : String(v); }
  function yaz(c, ad, v) { if (ad) c.b.deger[ad] = v; }
  function ikili(g, sonuc) { return g.ikili ? sonuc ? 1 : 2 : sonuc ? 0 : -1; }
  function ayir(yazi, ayrac) { return metin(yazi).split(metin(ayrac) || ','); }
  /** Özel veri: {seviye:5,ad:"Ali"} içindeki sayı ve yazılar değişken olur. Bozuksa hiçbiri. */
  function veriKat(b, yazi) { var n = yazi ? T.nbtOku(yazi) : { d: {} }; for (var a in n.d) if (typeof n.d[a] !== 'object') b.deger[a] = typeof n.d[a] === 'boolean' ? Number(n.d[a]) : n.d[a]; return b; }
  P.veriKat = veriKat;
  function kopyaBaglam(s, b) { var y = s.baglam(b.ozne, b.nesne, Object.assign({}, b.deger)); y.sunucudan = b.sunucudan; return y; }

  // ---- Düğümler: this = Sistem, g = düğüm, c = { d, id, bolum, b, ... } ----

  function islet(g, c, sonuc) { yaz(c, g.cikti, sonuc); return g.ikili ? dogru(sonuc) ? 1 : 2 : 0; }
  D.tetik = function (g, c) {
    var b = veriKat(kopyaBaglam(this, c.b), this.doldur(g.ozel || '', c.b));
    this.tetik(g.tetik, b, (c.bolum || 'dialogues') + '/' + c.id + '/' + g.no);
    if (g.iptal) { if (b.iptal) c.b.iptal = true; return ikili(g, true); }
    return ikili(g, !b.iptal);
  };
  D.secim = function (g, c) {
    var y = g.ifade.trim() ? Kosul.ifade(g.ifade, { s: this, ozne: c.b.ozne, nesne: c.b.nesne, deger: c.b.deger }) : { neden: 'ifade boş' };
    if (y.neden || typeof y.deger !== 'number') { this.not('"' + c.id + '" içindeki Seçim düğümü ifadesini okuyamadı, kol durdu' + (y.neden ? ': ' + y.neden : '.')); return -1; }
    return 1 + Math.trunc(y.deger);
  };
  D.zaman = function (g, c) {
    if (!(g.tik > 0)) return 0;
    var k = c.kok || c;
    if ((k.catal = (k.catal || 0) + 1) > CATAL) { basarisiz(this, c, 'aynı anda ' + CATAL + ' bekleyen koldan fazlası olamaz'); return -1; }
    this.catallar.push({ g: g, c: c, kalan: Math.round(g.tik) });
    return -1;
  };
  D.iptal = function (g, c) { c.b.iptal = true; return -1; };
  D.ata = function (g, c) { yaz(c, g.degisken, g.ifade ? coz(this, c, g.deger) : this.doldur(g.deger, c.b)); return 0; };
  D.al = function (g, c) { return islet(g, c, c.b.deger[g.degisken]); };
  D.dondur = function (g, c) { c.bitti = true; c.donen = g.ifade ? coz(this, c, g.deger) : this.doldur(g.deger, c.b); return -1; };
  D.fonksiyon = function (g, c) {
    var f = (this.k.functions || {})[g.fonksiyon], b, s;
    if (!f || dugum(f, f.ana) === null) { this.not('Fonksiyon düğümü "' + (g.fonksiyon || '') + '" fonksiyonunu ' + (f ? 'boş buldu: giriş düğümü yok.' : 'bulamadı.')); return ikili(g, false); }
    b = veriKat(kopyaBaglam(this, c.b), this.doldur(g.ozel || '', c.b));
    s = this.fonksiyon(g.fonksiyon, b, c);
    if (g.iptal && b.iptal) c.b.iptal = true;
    return islet(g, c, s);
  };
  D.hesap = function (g, c) {
    var a = sayi(girdi(this, c, g.aIfade, g.a)), b = sayi(girdi(this, c, g.bIfade, g.b)), u = sayi(girdi(this, c, g.cIfade, g.c)), r = this.o.rastgele;
    return islet(g, c, {
      add: function () { return a + b; }, subtract: function () { return a - b; }, multiply: function () { return a * b; }, divide: function () { return b ? a / b : 0; }, mod: function () { return b ? a % b : 0; },
      min: function () { return Math.min(a, b); }, max: function () { return Math.max(a, b); }, clamp: function () { return Math.max(b, Math.min(u, a)); },
      random: function () { return Math.min(a, b) + r() * Math.abs(a - b); }, round: function () { return Math.round(a); }, floor: function () { return Math.floor(a); }, ceil: function () { return Math.ceil(a); },
      abs: function () { return Math.abs(a); }, lerp: function () { return a + (b - a) * u; }
    }[g.islem]());
  };
  D.yazi = function (g, c) {
    var a = girdi(this, c, g.aIfade, g.a), b = girdi(this, c, g.bIfade, g.b), u = girdi(this, c, g.cIfade, g.c), m = metin(a);
    return islet(g, c, {
      lower: function () { return m.toLowerCase(); }, upper: function () { return m.toUpperCase(); }, trim: function () { return m.trim(); }, replace: function () { return m.split(metin(b)).join(metin(u)); },
      contains: function () { return m.indexOf(metin(b)) >= 0; }, split: function () { return ayir(a, b); }, join: function () { return (Array.isArray(a) ? a : a === undefined || a === null ? [] : [a]).map(metin).join(metin(b)); }, length: function () { return m.length; }
    }[g.islem]());
  };
  D.liste = function (g, c) {
    var l = c.b.deger[g.liste], v = girdi(this, c, g.degerIfade, g.deger), ek = girdi(this, c, g.ekIfade, g.ek), n = Math.round(sayi(v)), s;
    l = Array.isArray(l) ? l : l === undefined || l === null ? [] : [l];
    switch (g.islem) {
      case 'create': s = l = Array.isArray(v) ? v.slice() : metin(v) ? ayir(v, ek || '') : []; break;
      case 'add': l.push(v); s = l; break;
      case 'remove_value': n = l.indexOf(v); if (n >= 0) l.splice(n, 1); s = n >= 0; break;
      case 'remove_at': s = n >= 0 && n < l.length ? l.splice(n, 1)[0] : null; break;
      case 'clear': l.length = 0; s = l; break;
      case 'get': return islet(g, c, n >= 0 && n < l.length ? l[n] : null);
      case 'size': return islet(g, c, l.length);
      case 'contains': return islet(g, c, l.indexOf(v) >= 0);
      default: return islet(g, c, l.indexOf(v));
    }
    yaz(c, g.liste, l);
    return islet(g, c, s);
  };
  function yolBul(n, yol, yap) { var p = String(yol).split('.'), i; for (i = 0; n && i < p.length - 1; i++) { if (!n.d[p[i]] || !n.d[p[i]].d) { if (!yap) return null; n.d[p[i]] = { d: {} }; } n = n.d[p[i]]; } return n ? [n.d, p[i]] : null; }
  D.nbt = function (g, c) {
    var n = c.b.deger[g.bilesik], v = g.islem === 'get' || g.islem === 'has' || g.islem === 'stringify' || g.islem === 'remove' ? null : girdi(this, c, g.ifade, g.veri), y, s = null;
    if (typeof n === 'string') n = T.nbtOku(n);
    if (!n || !n.d) n = null;
    if (g.islem === 'parse') { s = typeof v === 'string' ? T.nbtOku(v) : v && v.d ? v : null; if (s) yaz(c, g.cikti || g.bilesik, s); return g.ikili ? s ? 1 : 2 : 0; }
    if (g.islem === 'set' || g.islem === 'merge') {
      n = n || { d: {} };
      if (g.islem === 'set') { y = g.yol && yolBul(n, g.yol, true); if (y) y[0][y[1]] = v; } else { y = typeof v === 'string' ? T.nbtOku(v) : v; for (var a in (y || {}).d || {}) n.d[a] = y.d[a]; }
      yaz(c, g.bilesik, n); return islet(g, c, n);
    }
    y = n && g.yol ? yolBul(n, g.yol) : null;
    if (g.islem === 'get') s = y && y[0][y[1]] !== undefined ? y[0][y[1]] : null;
    else if (g.islem === 'has') s = !!y && y[0][y[1]] !== undefined;
    else if (g.islem === 'remove') { if (y) delete y[0][y[1]]; s = n; } else s = n ? metin(n) : '{}';
    return islet(g, c, s);
  };
  /** Döngü düğümleri çocuklarını kendileri yürütür, sonra durur. bas(i): false derse döngü biter. */
  function dongu(s, g, c, bas) {
    var l = cocuklar(c.d, g.no), i, j;
    for (i = 0; bas(i); i++) {
      yaz(c, g.sira, i);
      for (j = 0; j < l.length && !(c.bitti || c.kir || c.devam); j++) yurut(s, l[j], c);
      if (c.bitti) return -1;
      if (c.kir) { c.kir = false; break; }
      c.devam = false;
    }
    return -1;
  }
  D.tekrar = function (g, c) { var n = Math.max(0, Math.round(sayi(girdi(this, c, g.ifade, g.kez)))); return dongu(this, g, c, function (i) { return i < n; }); };
  D.herbiri = function (g, c) { var v = c.b.deger[g.liste], l = Array.isArray(v) ? v.slice() : v === undefined || v === null ? [] : [v]; return dongu(this, g, c, function (i) { if (i < l.length) yaz(c, g.oge, l[i]); return i < l.length; }); };
  D.surdukce = function (g, c) { var self = this, n = Math.max(1, Math.round(sayi(coz(this, c, g.enCok)))); return dongu(this, g, c, function (i) { return i < n && dogru(coz(self, c, g.kosul)); }); };
  D.cik = function (g, c) { c.kir = true; return -1; };
  D.devam = function (g, c) { c.devam = true; return -1; };

  // ---- Yürütme ----

  function dugum(d, no) { return d.dugum.filter(function (g) { return g.no === no; })[0] || null; }
  function cocuklar(d, no) { return d.bag.filter(function (b) { return b[0] === no; }).map(function (b) { return dugum(d, b[1]); }).filter(Boolean); }
  function basarisiz(s, c, neden) { c.bitti = c.bozuk = true; c.donen = false; s.not('"' + c.id + '" yarıda kaldı: ' + neden + '.'); }

  function yurut(s, g, c, atla) {
    if (c.bitti) return;
    var k = c.kok || c;
    if (k.sayi >= EN_COK) { basarisiz(s, c, 'en fazla ' + EN_COK + ' düğüm çalışır. Kendine dönen bir bağ ara'); return; }
    if (c.derin >= DERIN) { basarisiz(s, c, 'iç içe en fazla ' + DERIN + ' düğüm olur. Kendine dönen bir bağ ara'); return; }
    k.sayi++;
    var n = atla ? 0 : D[g.tur].call(s, g, c), l, i;
    if (!atla && k.sayi <= 300) s.o.yay({ t: 'dugum', bolum: c.bolum, id: c.id, no: g.no, tur: g.tur, sonuc: n });
    if (c.bitti || n < 0) return;
    l = cocuklar(c.d, g.no); c.derin++;
    if (n === 0) for (i = 0; i < l.length && !c.bitti; i++) yurut(s, l[i], c);
    else if (n <= l.length) yurut(s, l[n - 1], c);
    c.derin--;
  }

  /** Olayı çalıştırır. false: giriş düğümü yok ya da olay yok. */
  P.olay = function (id, b) {
    var d = (this.k.events || {})[id], g = d && dugum(d, d.ana);
    if (!g) return false;
    this.o.yay({ t: 'grafik', bolum: 'events', id: id });
    yurut(this, g, { d: d, id: id, bolum: 'events', b: b, sayi: 0, derin: 0 });
    return true;
  };
  /** Fonksiyonu çalıştırıp sonucunu verir. Döndür düğümüne varılmazsa sonuç "iptal edilmedi", yani true olur. */
  P.fonksiyon = function (id, b, ust) {
    var d = (this.k.functions || {})[id], g = d && dugum(d, d.ana), c = { d: d, id: id, bolum: 'functions', b: b, sayi: 0, derin: 0, kok: ust ? ust.kok || ust : null, fonk: ust ? (ust.fonk || 0) + 1 : 0 };
    b.sunucudan = true;
    if (g && c.fonk > FONK_DERIN) { basarisiz(this, c, 'fonksiyonlar birbirini en fazla ' + FONK_DERIN + ' kez iç içe çağırır'); return false; }
    if (g) { this.o.yay({ t: 'grafik', bolum: 'functions', id: id }); yurut(this, g, c); }
    return c.bitti ? c.donen : !b.iptal;
  };
  var eskiKomutDugumu = D.komut;
  D.komut = function (g, c) { return c.b.sunucudan ? ikili(g, this.komut(this.doldur(g.komut, c.b), null, true) > 0) : eskiKomutDugumu.call(this, g, c); };

  var eskiKomutTetigi = Sistem.TETIK.command;
  Sistem.TETIK.command = function (t, b) { if (b.sunucudan) { if (t.komut) this.komut(this.doldur(t.komut, b), null, true); } else eskiKomutTetigi.call(this, t, b); };
  Sistem.TETIK.event = function (t, b) {
    if (!t.ad) return;
    var d = (this.k.events || {})[t.ad], y = t.ozel ? veriKat(kopyaBaglam(this, b), t.ozel) : b;
    if (!d) { this.not('Tetikleyici "' + t.ad + '" olayını aradı, bulamadı. Gerçek Mappet bunu oyunda söylemez.'); return; }
    if (!this.olay(t.ad, y)) this.not('"' + t.ad + '" olayının giriş düğümü yok, hiçbir şey çalışmadı. Tetikleyiciden çağrılınca Mappet bunu söylemez.');
    if (y.iptal) b.iptal = true;
  };
  Sistem.KOMUT.event = {
    trigger: {
      en: 2, kullanim: '<hedef> <olay> [veri]', yap: function (a, kim, yanlis) {
        var h = this.hedefBul(a[0], kim), d = (this.k.events || {})[a[1]];
        if (!d) return yanlis('"' + a[1] + '" kimlikli olay bulunamadı!');
        if (dugum(d, d.ana) === null) return yanlis('"' + a[1] + '" kimlikli olay boş (giriş düğümü yok)!');
        if (!h) return yanlis('"' + a[0] + '" bulunamadı. İlk sıra hedefindir: @p, @s, oyuncu adı ya da ~');
        this.olay(a[1], veriKat(this.baglam(h.ozne), a.slice(2).join(' '))); return 1;
      }
    },
    stop: {
      en: 1, kullanim: '<olay>', yap: function (a) {
        var once = this.catallar.length;
        this.catallar = this.catallar.filter(function (x) { return x.c.id !== a[0]; });
        this.bildir('§7' + (once - this.catallar.length) + '§f olaylar, §7' + a[0] + '§f kimliğiyle durduruldu!'); return 1;
      }
    }
  };
  Sistem.TAMAMLA['<olay>'] = 'events';

  Sistem.KUR.push(function () { this.catallar = this.catallar || []; });
  // Zamanlayıcı düğümünün altı bekler: her tick biri düşer, sıfırdan sonraki turda çocuklar çalışır.
  Sistem.TIK.push(function () {
    var self = this, l = this.catallar, bitti = [];
    if (!l.length) return;
    this.catallar = l.filter(function (x) { if (x.kalan-- > 0) return true; bitti.push(x); return false; });
    bitti.forEach(function (x) { if (x.c.bozuk) return; self.o.yay({ t: 'grafik', bolum: x.c.bolum, id: x.c.id, surer: true }); x.c.derin = 0; yurut(self, x.g, x.c, true); });
  });

  // ---- c.executeFunction ----

  var Olay = T.arac.Olay;
  if (!Olay.executeFunction) Olay.executeFunction = function (ad, veri) {
    var o = this._.o, s = o.sistem, b;
    if (!s) return true;
    b = veriKat(s.baglam(this._.ozne, this._.nesne, Object.assign({}, this._.deger)), veri === undefined || veri === null ? '' : String(veri));
    if (!(s.k.functions || {})[ad]) s.not('Script "' + ad + '" fonksiyonunu çağırdı ama öyle bir fonksiyon yok. Mappet hata vermez, true döndürür.');
    return s.fonksiyon(String(ad), b);
  };

  // ---- Denetim ----

  Sistem.DENEME = Object.assign(Sistem.DENEME || {}, {
    /** Olayı komutla tetikler; veri: "{seviye:5}" */
    olayCalistir: function (ad, veri) { this.is({ tur: 'komut', yazi: '/mp event trigger @p ' + ad + (veri ? ' ' + veri : '') }); return this; },
    /** Çalışan düğümlerin türleri, sırayla: ["kosul", "komut"] */
    dugumler: function (id) { return this.olay('dugum').filter(function (e) { return !id || e.id === id; }).map(function (e) { return e.tur; }); },
    /** Fonksiyonu çağırıp sonucunu alır: d.fonksiyon("odul", { seviye: 5 }) */
    fonksiyon: function (ad, veri) { this.olsun((this.k.functions || {})[ad], 'Fonksiyonlar bölümünde ' + ad + ' adında bir fonksiyon yok.'); return this.sistem.fonksiyon(ad, this.sistem.baglam(this.oyuncu, null, Object.assign({}, veri || {}))); },
    grafik: function (bolum, ad) { return (this.k[bolum] || {})[ad] || null; }
  });

  return Sistem;
});
