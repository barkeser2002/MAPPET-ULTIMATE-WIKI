/* Mappet Bootcamp: Blockbuster pozları, saf hesap. Dünya (gorunum.js) ve ekran (gorunum3b.js) aynı hesabı kullanır.

   Poz: { uzuv: { P: [x, y, z], R: [x, y, z], S: [x, y, z], F: sabit mi } }, ölçüler 1/16 blok ve derece.
   Kurallar Blockbuster'ın ModelPose ve AnimationManager sınıflarındaki gibidir: özel pozda yazılmayan uzuv
   ayaktaki yerini değil 0, 0, 0 noktasını alır; tamsayı listesi okunmaz (ondalık, yani f'li sayı ister). */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur();
  else kok.Poz = kur();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var UZUV = ['anchor', 'body', 'head', 'right_arm', 'left_arm', 'right_leg', 'left_leg'];
  var AYAKTA = { anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0] };
  // Fred'in hazır pozlarından derslerde geçenler: yalnız dönen uzuvlar
  var HAZIR = {
    t_pose: { right_arm: [0, 0, -90], left_arm: [0, 0, 90] }, dabbing: { right_arm: [-90, -50, 0], left_arm: [0, 0, 100], head: [30, 25, 0] },
    sitting: { right_leg: [-85, 10, 0], left_leg: [-85, -10, 0] }, riding: { right_leg: [-80, 18, 0], left_leg: [-80, -18, 0], right_arm: [-35, 0, 0], left_arm: [-35, 0, 0] }
  };

  function uclu(l) { return l && l.tip === 'float' && l.length >= 3 ? [l[0], l[1], l[2]] : null; }
  function bos(p, r) { return { P: p.slice(), R: (r || [0, 0, 0]).slice(), S: [1, 1, 1], F: false }; }

  /** Morph'un NBT'sinden (ham { d: {...} }) poz. */
  function coz(n) {
    var d = n.d, y = {}, o = d.CustomPose && d.CustomPose.d && d.CustomPose.d.Poses && d.CustomPose.d.Poses.d, h = HAZIR[d.Pose] || {};
    UZUV.forEach(function (u) {
      if (!o) { y[u] = bos(AYAKTA[u], h[u]); return; }
      var t = o[u] && o[u].d || {};
      y[u] = bos(uclu(t.P) || [0, 0, 0], uclu(t.R)); y[u].S = uclu(t.S) || [1, 1, 1]; y[u].F = !!t.F;
    });
    return y;
  }

  // ---- Geçiş eğrileri: Interp numarası 0-30, McLib'deki sırayla ----

  function us(n) { return function (x) { return Math.pow(x, n); }; }
  function ziplama(x) { x = 1 - x; var n = 7.5625, d = 2.75; return 1 - (x < 1 / d ? n * x * x : x < 2 / d ? n * (x -= 1.5 / d) * x + 0.75 : x < 2.5 / d ? n * (x -= 2.25 / d) * x + 0.9375 : n * (x -= 2.625 / d) * x + 0.984375); }
  var GIRIS = [us(2), us(3), function (x) { return x ? Math.pow(2, 10 * (x - 1)) : 0; }, function (x) { return x * x * (2.70158 * x - 1.70158); },
    function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : -Math.pow(2, 10 * x - 10) * Math.sin((x * 10 - 10.75) * 2 * Math.PI / 3); }, ziplama, function (x) { return 1 - Math.cos(x * Math.PI / 2); }, us(4), us(5), function (x) { return 1 - Math.sqrt(Math.max(0, 1 - x * x)); }];
  /** Geçişin x anında (0-1) ne kadarı bitmiş. */
  function egri(no, x) {
    x = Math.max(0, Math.min(1, x)); no = Math.round(no || 0);
    if (no < 1 || no > 30) return x;
    var f = GIRIS[Math.floor((no - 1) / 3)], k = (no - 1) % 3;
    return k === 0 ? f(x) : k === 1 ? 1 - f(1 - x) : x < 0.5 ? f(2 * x) / 2 : 1 - f(2 - 2 * x) / 2;
  }
  function kar(a, b, k) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * k; }); }
  function ara(a, b, k) {
    var y = {};
    UZUV.forEach(function (u) { y[u] = { P: kar(a[u].P, b[u].P, k), R: kar(a[u].R, b[u].R, k), S: kar(a[u].S, b[u].S, k), F: b[u].F }; });
    return y;
  }
  /** Süren geçişin o anki pozu. g: { a, b, sure, egri }, yas: başlayalı kaç tick oldu. */
  function simdi(g, yas) { return !g.a || !(g.sure > 0) || yas >= g.sure ? g.b : ara(g.a, g.b, egri(g.egri, yas / g.sure)); }
  /** İki poz arasındaki en büyük açı farkı (derece). */
  function fark(a, b) { var n = 0; UZUV.forEach(function (u) { for (var i = 0; i < 3; i++) n = Math.max(n, Math.abs(a[u].R[i] - b[u].R[i])); }); return n; }

  return { UZUV: UZUV, AYAKTA: AYAKTA, coz: coz, egri: egri, ara: ara, simdi: simdi, fark: fark };
});
