/* Mappet Bootcamp: ışın izleme (rayTrace, rayTraceBlock).

   Kurallar Mappet'in ve Minecraft 1.12.2'nin kurallarıdır: seçilebilen her blok ışını keser (çimen, çiçek, meşale,
   levha), hava, ateş ve sıvılar kesmez. Hiçbir şeye çarpmayan ışın yine de son geçtiği bloğu verir; başladığı bloktan
   çıkmayan ışında ise sonuç boştur: getBlock ve getHitPosition null döner. Yüz (hangi taraf) API'de yoktur.

   Her ışın ekranda çizilir: yeşil blok, kırmızı varlık, gri boşa giden (cizgi.js).
   kap.js'e takılır. Hem Web Worker'da hem Node'da çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) { require('./kap.js'); module.exports = kur(require('./taklit.js'), require('./denetim.js')); }
  else kok.Isin = kur(kok.Taklit, kok.Denetim);
})(typeof self !== 'undefined' ? self : this, function (T, Denetim) {
  'use strict';

  var A = T.arac, sinif = A.sinif, yeni = A.yeni, sayi = A.sayi, Konum = A.Konum;

  // ---- Seçim kutuları (tam blok olmayanlar) ----

  var BOS = /^(air|water|flowing_water|lava|flowing_lava|fire|mappet:region)$/;
  var KUTU = {
    tallgrass: [0.1, 0, 0.1, 0.9, 0.8, 0.9], deadbush: [0.1, 0, 0.1, 0.9, 0.8, 0.9], sapling: [0.1, 0, 0.1, 0.9, 0.8, 0.9], yellow_flower: [0.3, 0, 0.3, 0.7, 0.6, 0.7], red_flower: [0.3, 0, 0.3, 0.7, 0.6, 0.7],
    brown_mushroom: [0.3, 0, 0.3, 0.7, 0.4, 0.7], red_mushroom: [0.3, 0, 0.3, 0.7, 0.4, 0.7], torch: [0.4, 0, 0.4, 0.6, 0.6, 0.6], redstone_torch: [0.4, 0, 0.4, 0.6, 0.6, 0.6], redstone_wire: [0, 0, 0, 1, 0.0625, 1],
    stone_slab: [0, 0, 0, 1, 0.5, 1], wooden_slab: [0, 0, 0, 1, 0.5, 1], carpet: [0, 0, 0, 1, 0.0625, 1], snow_layer: [0, 0, 0, 1, 0.125, 1], rail: [0, 0, 0, 1, 0.125, 1], reeds: [0.125, 0, 0.125, 0.875, 1, 0.875],
    chest: [0.0625, 0, 0.0625, 0.9375, 0.875, 0.9375], fence: [0.375, 0, 0.375, 0.625, 1, 0.625], standing_sign: [0.25, 0, 0.25, 0.75, 1, 0.75], stone_pressure_plate: [0.0625, 0, 0.0625, 0.9375, 0.0625, 0.9375], waterlily: [0.0625, 0, 0.0625, 0.9375, 0.09375, 0.9375]
  };
  function kutu(b) { return KUTU[b._.id] || [0, 0, 0, 1, 1, 1]; }

  /** Doğru parçasının kutuya ilk girdiği yer: 0 ile 1 arası oran; değmiyorsa null. Kutunun içinden başlayan ışın çıkışta değer. */
  function kes(a, b, k) {
    var gir = -Infinity, cik = Infinity;
    for (var i = 0; i < 3; i++) {
      var d = b[i] - a[i];
      if (Math.abs(d) < 1e-9) { if (a[i] < k[i] || a[i] > k[i + 3]) return null; continue; }
      var u = (k[i] - a[i]) / d, v = (k[i + 3] - a[i]) / d;
      gir = Math.max(gir, Math.min(u, v)); cik = Math.min(cik, Math.max(u, v));
    }
    if (gir > cik) return null;
    var s = gir >= 0 ? gir : cik;
    return s >= 0 && s <= 1 ? s : null;
  }
  function nokta(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function uzak(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }

  /** Blok ışını: { tip: 'blok' | 'bos', yer: [x, y, z], nokta } ya da null (ışın tek bloğun içinde kaldı). */
  function blokIsin(o, a, b) {
    var c = a.map(Math.floor), son = b.map(Math.floor), en = null, t = 0;
    for (var n = 0; n < 201; n++) {
      var h = o.blokAl(c[0], c[1], c[2]);
      if (!BOS.test(h._.id)) {
        var k = kutu(h), g = kes(a, b, [c[0] + k[0], c[1] + k[1], c[2] + k[2], c[0] + k[3], c[1] + k[4], c[2] + k[5]]);
        if (g !== null) return { tip: 'blok', yer: c.slice(), nokta: nokta(a, b, g) };
      } else if (n) en = { tip: 'bos', yer: c.slice(), nokta: nokta(a, b, t) };
      if (c[0] === son[0] && c[1] === son[1] && c[2] === son[2]) return en;
      // Bir sonraki bloğun sınırı
      var s = 0, ilk = Infinity;
      for (var i = 0; i < 3; i++) if (son[i] !== c[i]) { var u = ((son[i] > c[i] ? c[i] + 1 : c[i]) - a[i]) / (b[i] - a[i]); if (u < ilk) { ilk = u; s = i; } }
      t = ilk; c[s] += son[s] > c[s] ? 1 : -1;
    }
    return en;
  }
  function vurulur(v) { var h = v._; return h.tur !== 'item' && h.can > 0 && h.kip !== 3 && !(h.hal && h.hal.vurulmaz); }

  /** Varlıklar dahil ışın. haric: ışını çıkaran varlık. */
  function isin(o, a, b, haric, varlikli) {
    var r = blokIsin(o, a, b);
    if (varlikli) {
      var sinir = r ? uzak(r.nokta, a) : uzak(a, b), bulunan = null;
      o.hepsi().forEach(function (v) {
        if (v._ === haric || !vurulur(v)) return;
        var h = v._, y = v.getWidth() / 2, g = kes(a, b, [h.x - y, h.y, h.z - y, h.x + y, h.y + v.getHeight(), h.z + y]);
        if (g === null) return;
        var p = nokta(a, b, g), ic = Math.abs(a[0] - h.x) < y && a[1] > h.y && a[1] < h.y + v.getHeight() && Math.abs(a[2] - h.z) < y, m = ic ? 0 : uzak(p, a);
        if (m < sinir) { sinir = m; bulunan = { tip: 'varlik', varlik: v, nokta: p, yer: p.map(Math.floor) }; }
      });
      if (bulunan) r = bulunan;
    }
    var n = r ? r.nokta : b;
    if (r && r.tip === 'bos') n = b;
    o.yay({ t: 'cizgi', tur: 'line', x: a[0], y: a[1], z: a[2], x2: n[0], y2: n[1], z2: n[2], renk: !r || r.tip === 'bos' ? '#c9ced6' : r.tip === 'blok' ? '#7be07b' : '#ff6b5e', sure: 2600 });
    if (r && r.tip === 'blok') o.yay({ t: 'cizgi', tur: 'box', x: n[0], y: n[1], z: n[2], bx: 0.06, by: 0.06, bz: 0.06, renk: '#ffffff', sure: 2600 });
    return yeni(Sonuc, { r: r });
  }

  var Sonuc = sinif('IScriptRayTrace', {
    isMissed: function () { return !this._.r || this._.r.tip === 'bos'; },
    isBlock: function () { return !!this._.r && this._.r.tip === 'blok'; },
    isEntity: function () { return !!this._.r && this._.r.tip === 'varlik'; },
    getEntity: function () { return this._.r && this._.r.varlik || null; },
    getBlock: function () { var r = this._.r; return r ? new Konum(r.yer[0], r.yer[1], r.yer[2]) : null; },
    getHitPosition: function () { var r = this._.r; return r ? new Konum(r.nokta[0], r.nokta[1], r.nokta[2]) : null; }
  });

  function gozden(v, uzaklik, ad, varlikli) {
    var h = v._, u = sayi(uzaklik, ad), y = v.getLook(), a = [h.x, h.y + v.getEyeHeight(), h.z];
    return isin(h.o, a, [a[0] + y.x * u, a[1] + y.y * u, a[2] + y.z * u], h, varlikli);
  }
  A.Varlik.rayTrace = function (u) { return gozden(this, u, 'rayTrace', true); };
  A.Varlik.rayTraceBlock = function (u) { return gozden(this, u, 'rayTraceBlock', false); };
  function noktalar(l, ad) { var s = []; for (var i = 0; i < 6; i++) s.push(sayi(l[i], ad)); return s; }
  A.Dunya.rayTrace = function () { var s = noktalar(arguments, 'rayTrace'); return isin(this._.o, s.slice(0, 3), s.slice(3), null, true); };
  A.Dunya.rayTraceBlock = function () { var s = noktalar(arguments, 'rayTraceBlock'); return isin(this._.o, s.slice(0, 3), s.slice(3), null, false); };

  // ---- Denetim ----

  /** Oyuncuyu bir noktaya baktırır: d.bak(0.5, 65.5, 8) */
  Denetim.Deneme.prototype.bak = function (x, y, z) {
    var b = this.ben, dx = x - b.x, dy = y - (b.y + this.oyuncu.getEyeHeight()), dz = z - b.z;
    b.yaw = Math.atan2(-dx, dz) * 180 / Math.PI; b.pitch = -Math.atan2(dy, Math.hypot(dx, dz)) * 180 / Math.PI;
  };

  return { isin: isin, blokIsin: blokIsin };
});
