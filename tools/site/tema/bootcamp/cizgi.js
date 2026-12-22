/* Mappet Bootcamp: 3B ekranda kısa süre görünen çizgiler (şematiğin kutusu, ışının yolu).
   Worker "cizgi" olayı yollar: { t: 'cizgi', tur: 'box', x, y, z (orta), bx, by, bz (yarım boy), renk, sure }
   ya da { t: 'cizgi', tur: 'line', x, y, z, x2, y2, z2, renk, sure }. Çizen: dunya3b.js, tel(). */
(function () {
  'use strict';
  var liste = [], zaman = null;

  function canli() { var t = performance.now(); liste = liste.filter(function (c) { return c.son > t; }); return liste; }

  (window.BootEk = window.BootEk || []).push({
    kur: function (tz) {
      var s = tz.oyun.sahne;
      liste = [];
      if (!s.s || s.s.cizgili) return;
      var eski = s.s.cizgiler; s.s.cizgili = true;
      s.s.cizgiler = function () { var l = canli(), b = eski && eski(); return l.length ? l.concat(b || []) : b; };
    },
    olay: function (tz, e) {
      if (e.t !== 'cizgi') return;
      var s = tz.oyun.sahne, d = tz.oyun.d, c = Object.assign({}, e, { son: performance.now() + (e.sure || 2000) });
      // Işın gözden çıkar: tam karşıdan bakınca nokta gibi görünmesin diye elinin hizasından başlatılır.
      if (c.tur === 'line' && d && Math.hypot(c.x - d.ben.x, c.z - d.ben.z) < 0.4 && Math.abs(c.y - d.ben.y - 1.6) < 0.4) {
        var a = (s.yon === undefined ? d.ben.yaw || 0 : s.yon) * Math.PI / 180;
        var u = Math.hypot(c.x2 - c.x, c.y2 - c.y, c.z2 - c.z) || 1, o = Math.min(0.5, 1.1 / u);
        c.x += (c.x2 - c.x) * o - Math.cos(a) * 0.32; c.z += (c.z2 - c.z) * o - Math.sin(a) * 0.32; c.y += (c.y2 - c.y) * o - 0.3;
      }
      if (liste.length > 60) liste.shift();
      liste.push(c);
      if (!s.uyan) return;
      s.cizildi = null; s.uyan();
      clearTimeout(zaman); zaman = setTimeout(function () { s.cizildi = null; s.uyan(); }, (e.sure || 2000) + 60);      // sönünce son bir kez çiz
    }
  });
})();
