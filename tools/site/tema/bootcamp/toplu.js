/* Mappet Bootcamp: şematikler, toplu dolu alanlar ve yüklü olmayan bölge.

   Kurallar Mappet'in kurallarıdır: kayıt alındığı andaki blokları (hava dahil) tutar, saveToFile bir sorunu
   söylemez, olmayan dosyayı açmak da sessizdir ama ardından gelen place boş referans hatası verir.
   Yüklü olmayan bölgede setBlock, removeBlock ve fill hiçbir şey yapmaz, getBlock hava döndürür;
   şematik ise dünyaya doğrudan yazdığı için bölgeyi kendisi yükler.

     ortam: { "doldur": [["stonebrick", -3,64,6, 3,67,6], ["air", 0,64,6, 0,65,6]],     // köşeden köşeye dolu alan
              "yuklu": 48 }                                                             // oyunculara bu kadar uzak bölgeler yüklü değil

   kap.js'e takılır. Hem Web Worker'da hem Node'da çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) { require('./kap.js'); module.exports = kur(require('./taklit.js'), require('./denetim.js')); }
  else kok.Toplu = kur(kok.Taklit, kok.Denetim);
})(typeof self !== 'undefined' ? self : this, function (T, Denetim) {
  'use strict';

  var A = T.arac, sinif = A.sinif, yeni = A.yeni, sayi = A.sayi, hataAt = A.hataAt, W = A.Dunya, O = T.Ortam.prototype;
  function tam(x, ad) { return Math.trunc(sayi(x, ad)) + 0; }
  function sirali(a, b) { return a < b ? [a, b] : [b, a]; }

  // ---- Şematik ----

  function kutu(o, renk, x, y, z, en, boy, der) { o.yay({ t: 'cizgi', tur: 'box', x: x + en / 2, y: y + boy / 2, z: z + der / 2, bx: en / 2 + 0.03, by: boy / 2 + 0.03, bz: der / 2 + 0.03, renk: renk, sure: 1600 }); }

  var Sematik = sinif('IMappetSchematic', {
    loadFromWorld: function (x1, y1, z1, x2, y2, z2) {
      if (arguments.length < 6) hataAt('java.lang.NoSuchMethodException: loadFromWorld', 'loadFromWorld altı sayı ister: ilk köşenin x, y, z değeri, sonra karşı köşenin x, y, z değeri.');
      var o = this._.o, a = sirali(tam(x1, 'loadFromWorld'), tam(x2, 'loadFromWorld')), b = sirali(tam(y1, 'loadFromWorld'), tam(y2, 'loadFromWorld')), c = sirali(tam(z1, 'loadFromWorld'), tam(z2, 'loadFromWorld'));
      var s = { en: a[1] - a[0] + 1, boy: b[1] - b[0] + 1, der: c[1] - c[0] + 1, blok: [], varlik: [] };
      if (s.en * s.boy * s.der > 200000) hataAt('Can\'t keep up!', 'Bu kutu 200.000 bloktan büyük; gerçek sunucu da burada takılır.');
      for (var x = 0; x < s.en; x++) for (var y = 0; y < s.boy; y++) for (var z = 0; z < s.der; z++) {
        o.bolgeYukle(a[0] + x, c[0] + z);
        var k = o.kapAl(a[0] + x, b[0] + y, c[0] + z);
        s.blok.push({ b: o.blokAl(a[0] + x, b[0] + y, c[0] + z), kap: k ? kopya(k) : null });
      }
      // Kutunun içindeki yaratıklar ve düşmüş eşyalar da kayda girer (oyuncular girmez).
      s.varlik = o.varliklar.filter(function (v) { var h = v._; return h.x > a[0] && h.x < a[1] && h.y >= b[0] - 0.01 && h.y < b[1] && h.z > c[0] && h.z < c[1]; }).map(function (v) { return Object.assign({}, v._); });
      this._.s = s;
      kutu(o, '#7be07b', a[0], b[0], c[0], s.en, s.boy, s.der);
      return this;
    },
    /** x, y, z kaydın en küçük köşesinin konacağı yerdir. */
    place: function (x, y, z, degistir, hava) {
      var o = this._.o, s = this._.s, i = 0;
      x = tam(x, 'place'); y = tam(y, 'place'); z = tam(z, 'place');
      if (!s) hataAt('java.lang.NullPointerException', this._.dosya
        ? '"' + this._.dosya + '" adında kayıtlı bir şematik yok. loadFromFile bunu söylemez, hata ancak place çalışınca çıkar. Adın saveToFile içindekiyle harfi harfine aynı olduğuna bak.'
        : 'Bu şematiğin içi boş. Önce loadFromWorld ya da loadFromFile ile doldur.');
      if (degistir === undefined) degistir = true;
      if (hava === undefined) hava = true;
      for (var a = 0; a < s.en; a++) for (var b = 0; b < s.boy; b++) for (var c = 0; c < s.der; c++, i++) {
        var k = s.blok[i], X = x + a, Y = y + b, Z = z + c;
        o.bolgeYukle(X, Z);
        var var_ = o.blokAl(X, Y, Z);
        if (!degistir && !var_.isAir()) continue;
        if (!hava && k.b.isAir()) continue;
        if (!var_.isSame(k.b)) o.blokKoy(k.b, X, Y, Z);
        if (k.kap) { var r = o.kapAl(X, Y, Z); if (r) { var y2 = kopya(k.kap); r.ic = y2.ic; r.yazi = y2.yazi; r.ozelAd = y2.ozelAd; r.forge = y2.forge; } }
      }
      s.varlik.forEach(function (h) { var v = o.varlikEkle(h.tur, h.x, h.y, h.z); ['ad', 'can', 'enCok', 'yaw'].forEach(function (k) { if (h[k] !== undefined) v._[k] = h[k]; }); });
      o.kirli = true;
      kutu(o, '#ffc23e', x, y, z, s.en, s.boy, s.der);
      return this;
    },
    // Dosyaya yaratıklar da yazılır ama Mappet onları geri okumaz.
    saveToFile: function (ad) {
      var s = this._.s;
      this._.o.sematikler[String(ad)] = s ? { en: s.en, boy: s.boy, der: s.der, varlik: [], blok: s.blok.map(function (k) { return { b: k.b, kap: k.kap ? kopya(k.kap) : null }; }) } : null;
      return this;
    },
    loadFromFile: function (ad) { this._.dosya = String(ad); this._.s = this._.o.sematikler[String(ad)] || null; return this; }
  });
  function kopya(r) {
    return { tur: r.tur, ic: r.ic ? r.ic.map(function (e) { return e && !e.isEmpty() ? e.copy ? e.copy() : e : null; }) : null, yazi: r.yazi ? r.yazi.slice() : null, ozelAd: r.ozelAd, forge: { d: JSON.parse(JSON.stringify(r.forge.d)) } };
  }

  W.createSchematic = function () { return yeni(Sematik, { o: this._.o, s: null }); };

  // ---- Yüklü olmayan bölge (chunk) ----

  function bolge(x, z) { return Math.floor(x / 16) + ',' + Math.floor(z / 16); }
  /** Bir chunk, oyunculardan birine ortam.yuklu kadar yakınsa ya da biri onu yüklediyse yüklüdür. */
  O.bolgeYuklu = function (x, z) {
    var u = this.yuklu;
    if (!u || this.yuklenen[bolge(x, z)]) return true;
    var cx = Math.floor(x / 16) * 16 + 8, cz = Math.floor(z / 16) * 16 + 8;
    return this.oyuncular.some(function (p) { return Math.abs(p._.x - cx) <= u && Math.abs(p._.z - cz) <= u; });
  };
  O.bolgeYukle = function (x, z) { if (this.yuklu) this.yuklenen[bolge(x, z)] = true; };

  var eskiAl = W.getBlock, eskiKoy = W.setBlock, eskiKaldir = W.removeBlock, eskiFill = W.fill, eskiBak = W.testForBlock;
  W.getBlock = function (x, y, z) { var o = this._.o; if (o.yuklu) { var p = x && typeof x === 'object' ? x : { x: x, z: z }; if (!o.bolgeYuklu(p.x, p.z)) return T.hamBlok('air'); } return eskiAl.apply(this, arguments); };
  W.setBlock = function (b, x, y, z) { if (this._.o.yuklu && b && b._ && !this._.o.bolgeYuklu(x, z)) return; eskiKoy.apply(this, arguments); };
  W.removeBlock = function (x, y, z) { if (this._.o.yuklu && !this._.o.bolgeYuklu(x, z)) return; eskiKaldir.apply(this, arguments); };
  W.testForBlock = function (x, y, z) { if (this._.o.yuklu && !this._.o.bolgeYuklu(x, z)) return false; return eskiBak.apply(this, arguments); };
  W.fill = function (b, x1, y1, z1, x2, y2, z2) {
    var o = this._.o;
    if (!b || !b._) hataAt('java.lang.NullPointerException', 'fill ilk olarak bir blok ister: mappet.createBlockState("minecraft:stone", 0)');
    if (arguments.length < 7) hataAt('java.lang.NoSuchMethodException: fill', 'fill bir blok ve altı sayı ister: ilk köşenin x, y, z değeri, sonra karşı köşenin x, y, z değeri.');
    if (!o.yuklu) return eskiFill.apply(this, arguments);
    var a = sirali(tam(x1, 'fill'), tam(x2, 'fill')), d = sirali(tam(y1, 'fill'), tam(y2, 'fill')), c = sirali(tam(z1, 'fill'), tam(z2, 'fill'));
    for (var x = a[0]; x <= a[1]; x++) for (var z = c[0]; z <= c[1]; z++) if (o.bolgeYuklu(x, z)) eskiFill.call(this, b, x, d[0], z, x, d[1], z);
  };

  T.KUR.push(function (o, ayar) {
    o.sematikler = {}; o.yuklenen = {}; o.yuklu = ayar.yuklu || 0;
    (ayar.doldur || []).forEach(function (d) {
      var a = sirali(d[1], d[4]), b = sirali(d[2], d[5]), c = sirali(d[3], d[6]);
      for (var x = a[0]; x <= a[1]; x++) for (var y = b[0]; y <= b[1]; y++) for (var z = c[0]; z <= c[1]; z++) o.bloklar[[x, y, z]] = T.hamBlok(d[0], d[7] || 0);
    });
  });

  // ---- Denetim ----

  var De = Denetim.Deneme.prototype;
  /** Alandaki blokların sayısı: d.say("stonebrick", -3,64,6, 3,67,6) */
  De.say = function (id, x1, y1, z1, x2, y2, z2) { var n = 0; for (var x = x1; x <= x2; x++) for (var y = y1; y <= y2; y++) for (var z = z1; z <= z2; z++) if (this.ortam.blokAl(x, y, z)._.id === id) n++; return n; };
  /** Bir bloğu elle değiştirir; script çalıştırmaz, "blok" olaylarına karışmaz. */
  De.koy = function (id, x, y, z) { this.ortam.bloklar[[x, y, z]] = T.hamBlok(id); this.ortam.blokSurum++; };

  return { Sematik: Sematik };
});
