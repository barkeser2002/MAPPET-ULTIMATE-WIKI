/* Mappet Bootcamp: görünüşlerin ekran tarafı. Pozlu ve boyalı modeller, havada yazı ve resim, HUD sahnesi,
   kendi sesin (küçük bir ezgiyle) ve kamera sahnesi. Kuralları gorunum.js ve ses.js koyar, burası gösterir.

   Bütün çizimler bize aittir: dokular aşağıda piksel piksel, sesler tarayıcıda üretilir. */
(function () {
  'use strict';

  var Poz = window.Poz, tz_ = null, durum = {}, AYAK = Poz.coz({ d: {} });
  function sahne() { return tz_ && tz_.oyun && tz_.oyun.sahne; }

  // ---- Dokular ----

  var PIKSEL = {
    amblem: { renk: { k: '#1b1a17', y: '#ffe763', Y: '#dc9b17', b: '#2f6fd0', B: '#1f4a96', w: '#ffffff' }, s: ['.kkkkkkkkkkkkkk.', 'kYyyyyyyyyyyyyYk', 'kybbbbbbbBBBBByk', 'kybbbbbyBBBBBByk', 'kybbbbyyyBBBBByk', 'kybbbbyyyBBBBByk', 'kybyyyywyyyyBByk', 'kybbyyywyyyBBByk', 'kybbbyyyyyBBBByk', '.kybbyyyyyBBByk.', '.kybbyyByyBBByk.', '.kybbyBBByBBByk.', '..kybbbbBBBByk..', '...kyybbBByyk...', '.....kyyyyk.....', '.......kk.......'] },
    altin: { renk: { k: '#1b1a17', y: '#ffe763', Y: '#dc9b17', w: '#fff7cf' }, s: ['...kkkkkk...', '..kyyyyyyk..', '.kywwyyyyYk.', 'kywyyYYyyyYk', 'kywyYyyyyyYk', 'kyyyYyyyyyYk', 'kyyyYyyyyyYk', 'kyyyyYYyyyYk', 'kyyyyyyyyyYk', '.kyyyyyyyYk.', '..kYYYYYYk..', '...kkkkkk...'] },
    yok: { renk: { k: '#141414', m: '#d018c8' }, s: ['mmmmkkkk', 'mmmmkkkk', 'mmmmkkkk', 'mmmmkkkk', 'kkkkmmmm', 'kkkkmmmm', 'kkkkmmmm', 'kkkkmmmm'] }
  };
  var dokular = {};
  /** Adresten resim: { t: tuval, w, h, uzun: uzun kenar }. Bilinmeyen adreste oyundaki gibi mor-siyah kareler. */
  function doku(adres) {
    var ad = String(adres || '').replace(/^mp\.tex:/, '').replace(/\.png$/, '').split('/').pop(), d = dokular[ad];
    if (d) return d;
    var t = document.createElement('canvas'), c = t.getContext('2d', { willReadFrequently: true });
    if (ad === 'cerceve') {      // 16:9 kırmızı çerçeve: kenarda koyu, ortada saydam
      t.width = 96; t.height = 54;
      for (var y = 0; y < 54; y++) for (var x = 0; x < 96; x++) { var u = Math.min(x, 95 - x, y, 53 - y), a = u > 8 ? 0 : (1 - u / 9) * 0.85; if (a) { c.fillStyle = 'rgba(200,24,20,' + a.toFixed(2) + ')'; c.fillRect(x, y, 1, 1); } }
    } else {
      var p = PIKSEL[ad] || PIKSEL.yok; t.width = p.s[0].length; t.height = p.s.length;
      p.s.forEach(function (s, j) { for (var i = 0; i < s.length; i++) if (p.renk[s[i]]) { c.fillStyle = p.renk[s[i]]; c.fillRect(i, j, 1, 1); } });
    }
    return dokular[ad] = { t: t, w: t.width, h: t.height, uzun: Math.max(t.width, t.height) };
  }

  // ---- Yazı: 1 piksel 1/48 blok ----

  var RENK = { 0: '#000000', 1: '#0000aa', 2: '#00aa00', 3: '#00aaaa', 4: '#aa0000', 5: '#aa00aa', 6: '#ffaa00', 7: '#aaaaaa', 8: '#555555', 9: '#5555ff', a: '#55ff55', b: '#55ffff', c: '#ff5555', d: '#ff55ff', e: '#ffff55', f: '#ffffff' };
  function renkli(yazi, renk) {
    var l = [], simdi = 'rgb(' + renk.join() + ')';
    // Label morph'unda [ işareti renk kodu açar: [6 altın rengidir.
    String(yazi).replace(/\[/g, '§').split(/(§.)/).forEach(function (p) { if (/^§.$/.test(p)) simdi = RENK[p[1].toLowerCase()] || (p[1] === 'r' ? 'rgb(' + renk.join() + ')' : simdi); else if (p) l.push([p, simdi]); });
    return l;
  }
  /** Resmin aynı renkli yatay şeritleri: 3B'de her biri bir dörtgen olur. */
  function seritler(d) {
    if (d.serit) return d.serit;
    var v = d.t.getContext('2d').getImageData(0, 0, d.w, d.h).data, l = [];
    for (var y = 0; y < d.h; y++) for (var x = 0; x < d.w;) {
      var i = (y * d.w + x) * 4, a = v[i + 3], n = 1;
      if (a < 90) { x++; continue; }
      while (x + n < d.w && v[i + n * 4 + 3] >= 90 && Math.abs(v[i + n * 4] - v[i]) + Math.abs(v[i + n * 4 + 1] - v[i + 1]) + Math.abs(v[i + n * 4 + 2] - v[i + 2]) < 12) n++;
      l.push([x, y, n, v[i], v[i + 1], v[i + 2]]); x += n;
    }
    return d.serit = l;
  }

  // ---- 3B: dunya3b.js her varlıkta sorar. 0: olağan çizim, 1: çizildi, 2: çizildi, gölgesi yok ----

  function levha(c, o, m, d, b, ax, ay, e, golge) {
    var kat = c.k('beyaz'), M = c.M;
    function dort(x, y, w, h, z, r) { [[x, y + h], [x, y], [x + w, y], [x + w, y + h]].forEach(function (k) { var p = M.nokta(m, k[0], k[1], z); o.kose(p[0], p[1], p[2], 0.5, 0.5, kat, r[0], r[1], r[2], e.gok, e.isik, e.parlak, 0, e.a); }); }
    var sol = -d.w * b * ax, ust = d.h * b * ay;
    if (e.zemin) dort(sol - 3 * b, ust - d.h * b - 2 * b, d.w * b + 6 * b, d.h * b + 4 * b, -0.01, e.zemin);
    if (golge) seritler(d).forEach(function (s) { dort(sol + (s[0] + 1) * b, ust - (s[1] + 2) * b, s[2] * b, b, -0.004, [s[3] / 4, s[4] / 4, s[5] / 4]); });
    seritler(d).forEach(function (s) { dort(sol + s[0] * b, ust - (s[1] + 1) * b, s[2] * b, b, 0, [s[3] * e.r / 255, s[4] * e.g / 255, s[5] * e.b / 255]); });
  }
  /** Havadaki yazılar 3B resmin üstündeki tuvale, kendi yönleriyle basılır: harfler küçükken de okunur. Bir harf pikseli 1/48 bloktur. */
  var havada = {}, GECIRGEN = /glass|bars|torch|flower|tallgrass|sapling|fence|ladder|vine|mappet:|water|carpet|rail/;
  function yazilariCiz(s) {
    var l = havada, c = s.c; havada = {};
    if (!s.o || !s.o.son) return;
    Object.keys(l).forEach(function (u) {
      var g = l[u].g, m = l[u].m, M = l[u].M, k = s.o.son.k, a = M.nokta(m, 0, 0, 0), uz_ = Math.hypot(a[0] - k[0], a[1] - k[1], a[2] - k[2]), i, id;
      function yer(x, y) { var n = M.nokta(m, x, y, 0), p = s.o.ekran(n[0], n[1], n[2]); return p && [p.x * s.w, p.y * s.h]; }
      for (i = 0.4; i < uz_ - 0.3; i += 0.2) { id = s.o.blok(s.d.bloklar, Math.floor(k[0] + (a[0] - k[0]) * i / uz_), Math.floor(k[1] + (a[1] - k[1]) * i / uz_), Math.floor(k[2] + (a[2] - k[2]) * i / uz_)); if (id && !GECIRGEN.test(id)) return; }
      var o = yer(0, 0), x = yer(0.2, 0), y = yer(0, 0.2), b = s.yo / (0.2 * 48 * 4), p = renkli(g.yazi, g.renk), en = 0, sol, alt = (9 - 11 * g.ay) * 4;      // yazı 4 kat büyük yazılıp küçültülür
      if (!o || !x || !y || uz_ > 40) return;
      c.save(); c.setTransform((x[0] - o[0]) * b, (x[1] - o[1]) * b, (o[0] - y[0]) * b, (o[1] - y[1]) * b, o[0] * s.yo, o[1] * s.yo);
      c.font = '40px "Jersey 10", ui-monospace, monospace'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; p.forEach(function (q) { q[2] = c.measureText(q[0]).width; en += q[2]; }); sol = -en * g.ax;
      if (g.zemin) { c.globalAlpha = g.zeminAlfa || 1; c.fillStyle = 'rgb(' + g.zemin.join() + ')'; c.fillRect(sol - 12, alt - 44, en + 24, 60); c.globalAlpha = 1; }
      else { c.lineWidth = 5; c.lineJoin = 'round'; c.strokeStyle = 'rgba(20,20,18,.55)'; i = sol; p.forEach(function (q) { c.strokeText(q[0], i, alt); i += q[2]; }); }      // açık gökte de seçilsin
      i = sol; p.forEach(function (q) { if (g.golge) { c.fillStyle = 'rgba(0,0,0,.75)'; c.fillText(q[0], i + 4, alt + 4); } c.fillStyle = q[1]; c.fillText(q[0], i, alt); i += q[2]; });
      c.restore();
    });
  }
  function yaziKatmani(s) {
    if (!s || s.yaziEki) return;
    var eski = s.etiketler; s.yaziEki = true;
    s.etiketler = function (l, t) { eski.call(this, l, t); yazilariCiz(this); };
  }
  function pozu(v, g) {
    var u = v.v.uuid, d = durum[u], t = performance.now();
    if (!d || d.no !== g.no) d = durum[u] = { no: g.no, g: { a: g.onceki || null, b: g.poz || AYAK, sure: g.onceki ? g.sure : 0, egri: g.egri }, t: t - (g.yas || 0) * 50 };
    var yas = (t - d.t) / 50;
    if (yas < d.g.sure) { var s = sahne(); if (s) s.hareketli = true; }
    return Poz.simdi(d.g, yas);
  }
  window.Dunya3bEk = function (c, o, h, v, zaman, s, M, kam) {
    var g = v.v && v.v.gorunus, e, m, b;
    if (!g) return 0;
    c.M = M;
    if (g.tur === 'yok') return 2;
    if (g.tur === 'yazi' || g.tur === 'resim') {
      m = M.kay(M.bir(), v.x, v.y, v.z);
      if (g.kart) m = M.x(M.y(m, 180 - kam.yon), -kam.egim); else if (g.tur === 'resim') m = M.x(M.y(m, -(v.v.yaw || 0)), v.v.egim || 0);
      e = { r: 255, g: 255, b: 255, gok: 1, isik: 1, parlak: 0.35, a: 255, zemin: g.zemin };
      if (g.tur === 'yazi') { havada[v.v.uuid] = { m: m, g: g, M: M }; return 2; }      // yazıyı yazilariCiz basar
      e.r = g.renk[0]; e.g = g.renk[1]; e.b = g.renk[2]; b = doku(g.doku); levha(c, o, m, b, g.olcek / b.uzun, 0.5, 0.5, e); return 2;
    }
    if (g.tur === 'esya' || g.tur === 'blok') {
      e = { r: 255, g: 255, b: 255, gok: 1, isik: 0 }; m = M.y(M.kay(M.bir(), v.x, v.y + 0.5, v.z), -(v.v.yaw || 0));
      c.esya(o, m, g.tur === 'blok' ? g.blok : g.el, e, s); return v.v.goruntu ? 2 : 1;
    }
    if (g.tur !== 'player' || !g.renk || !(g.poz || g.boya || g.onceki)) return v.v.goruntu ? 0 : 0;
    figur(c, o, h, v, g, pozu(v, g), zaman, s, M);
    return v.v.goruntu ? 2 : 1;
  };
  function figur(c, o, h, v, g, poz, zaman, s, M) {
    var bo = g.boya || [255, 255, 255], x = Math.floor(v.x), z = Math.floor(v.z);
    var e = { r: bo[0], g: bo[1], b: bo[2], gok: h.gok(x, Math.max(64, Math.floor(v.y + 0.5)), z), isik: h.isiklar.length ? h.isik(v.x, v.y + 1, v.z) : 0, kizar: v.kizar || 0, a: 255 };
    var m = M.y(M.kay(M.bir(), v.x, v.y, v.z), -(v.yon || 0)); if (v.boy) m = M.olc(m, v.boy);
    var sal = Math.cos(v.adim || 0) * 48 * Math.min(1, v.adimGuc || 0), nefes = Math.sin(zaman / 900 + v.x + v.z) * 1.6, vur = v.salla ? Math.sin(Math.sqrt(v.salla) * Math.PI) * 70 : 0;
    var d = Object.assign({ goz: '#3a3a7a', pabuc: '#4a4a48', deri: '#e0a983', sac: '#4a3020', ust: '#35b8c9', alt: '#3d4a86' }, g.renk);
    function uz(mm, u, rx, ry, rz) {
      var p = poz[u], F = p.F ? 0 : 1, a = M.kay(mm, p.P[0] / 16, p.P[1] / 16, p.P[2] / 16);
      a = M.x(M.y(M.z(a, p.R[2] + (rz || 0) * F), p.R[1] + (ry || 0) * F), p.R[0] + (rx || 0) * F);
      return p.S[0] === 1 && p.S[1] === 1 && p.S[2] === 1 ? a : M.olc(a, p.S[0], p.S[1], p.S[2]);
    }
    function kut(mm, a, b, cc, w, hh, dd, dk) { c.kutu(o, mm, a, b, cc, w, hh, dd, dk, e); }
    var kok = uz(m, 'anchor'), gv = uz(kok, 'body'), kf = uz(kok, 'head', v.egim || 0), sag = uz(gv, 'right_arm', -sal * 0.8 - vur, 0, -nefes - 2), sol = uz(gv, 'left_arm', sal * 0.8, 0, nefes + 2);
    var du = 'duz:' + d.ust, bacak = 'bacak:' + [d.alt, d.pabuc], kol = 'kol:' + [d.ust, d.deri], yan = 'kafa:' + [d.deri, d.sac];
    kut(uz(gv, 'right_leg', sal), -2, -12, -2, 4, 12, 4, [bacak]); kut(uz(gv, 'left_leg', -sal), -2, -12, -2, 4, 12, 4, [bacak]);
    kut(gv, -4, -12, -2, 8, 12, 4, ['govde:' + [d.ust, d.alt, d.deri], du, du, du, du]);
    kut(sag, -2, -10, -2, 4, 12, 4, [kol]); kut(sol, -2, -10, -2, 4, 12, 4, [kol]);
    kut(kf, -4, 0, -4, 8, 8, 8, ['yuz:' + [d.deri, d.sac, d.goz], yan, yan, yan, 'tepe:' + d.sac, 'duz:' + d.deri]);
    if (v.el) c.esya(o, M.olc(M.x(M.z(M.y(M.kay(sag, 0, -9 / 16, 2 / 16), 62), 45), 0), 0.62), v.el, e, s, true);
  }

  // ---- HUD sahnesi ----

  /** Düz, önden bakan küçük resim: panel önizlemesi ve HUD'daki modeller için. k: 1 bloğun pikseli, (x, y) ayakların ortası. */
  function onden(c, g, x, y, k) {
    var b = k / 16 * (g.olcek || 1), r = Object.assign({ deri: '#e0a983', sac: '#4a3020', ust: '#35b8c9', alt: '#3d4a86' }, g.renk);
    function q(a, ust, w, h, renk) { c.fillStyle = renk; c.fillRect(x + a * b, y - ust * b, w * b, h * b); }
    var T = { wolf: ['#d6d1c8', 14, 9], zombie: null, skeleton: null, villager: null, chicken: ['#f1efe8', 12, 8], villager_golem: null }[g.tur];
    if (T) { q(-T[2] / 2, T[1], T[2], T[1] * 0.55, T[0]); q(-T[2] / 2, T[1] * 0.45, 3, T[1] * 0.45, T[0]); q(T[2] / 2 - 3, T[1] * 0.45, 3, T[1] * 0.45, T[0]); q(-3, T[1] + 3, 6, 6, g.tur === 'chicken' ? '#d99a1f' : '#b9b2a6'); q(-2, T[1] + 1, 1, 1, '#1b1a17'); q(1, T[1] + 1, 1, 1, '#1b1a17'); return; }
    if (g.tur === 'zombie') r = { deri: '#5f9a4c', sac: '#4b8239', ust: '#2c8a90', alt: '#443c84' }; else if (g.tur === 'skeleton') r = { deri: '#c4c4bc', sac: '#c4c4bc', ust: '#a4a49c', alt: '#b8b8b0' }; else if (g.tur === 'villager') r = { deri: '#c08f70', sac: '#a9785b', ust: '#6d4c36', alt: '#5a3f2c' }; else if (g.tur === 'villager_golem') r = { deri: '#d8cfc4', sac: '#cfc4b8', ust: '#d8cfc4', alt: '#bdb2a5' };
    q(-4, 12, 4, 12, r.alt); q(0, 12, 4, 12, r.alt); q(-0.25, 12, 0.5, 12, '#0003'); q(-4, 24, 8, 12, r.ust); q(-8, 24, 4, 8, r.ust); q(-8, 16, 4, 4, r.deri); q(4, 24, 4, 8, r.ust); q(4, 16, 4, 4, r.deri);
    q(-4, 32, 8, 8, r.deri); q(-4, 32, 8, 3, r.sac); q(-3, 28, 2, 1, '#ffffff'); q(1, 28, 2, 1, '#ffffff'); q(-2, 28, 1, 1, '#3a3a7a'); q(1, 28, 1, 1, '#3a3a7a');
  }
  /** Sahneleri çizer. k: bir arayüz pikselinin ekrandaki boyu. Ortografikte Y aşağıdan yukarı sayılır. */
  function hudCiz(c, W, H, k, l) {
    c.imageSmoothingEnabled = false;
    l.forEach(function (s) {
      s.morflar.forEach(function (m) {
        var g = m.g, x, y, b, z = 2 - (m.kay[2] || 0);
        if (!g || g.tur === 'yok') return;
        if (m.orto) { x = W * m.ox + m.kay[0] * k; y = H * (1 - m.oy) - m.kay[1] * k; b = k; }
        else { if (z <= 0.05) return; b = H / (2 * Math.tan((s.fov || 70) * Math.PI / 360) * z); x = W / 2 + m.kay[0] * b; y = H / 2 - (m.kay[1] - 1) * b; }
        var bx = b * m.olcek[0], by = b * m.olcek[1];
        c.save(); c.translate(x, y); if (m.don && m.don[2]) c.rotate(-m.don[2] * Math.PI / 180);
        if (g.tur === 'resim') {
          var d = doku(g.doku), w = d.w / d.uzun * g.olcek * bx, h = d.h / d.uzun * g.olcek * by;
          c.globalAlpha = g.alfa; c.drawImage(boyali(d, g.renk), -w / 2, -h / 2, w, h);
        } else if (g.tur === 'yazi') {
          var boy = by / 48 * 11, xx, gen = 0, p = renkli(g.yazi, g.renk); c.font = boy.toFixed(1) + 'px "Jersey 10", ui-monospace, monospace'; c.textBaseline = 'middle';
          p.forEach(function (q) { gen += c.measureText(q[0]).width; }); xx = -gen * g.ax;
          if (boy >= 2) p.forEach(function (q) { if (g.golge) { c.fillStyle = 'rgba(0,0,0,.75)'; c.fillText(q[0], xx + boy / 10, boy / 10); } c.fillStyle = q[1]; c.fillText(q[0], xx, 0); xx += c.measureText(q[0]).width; });
        } else onden(c, g, 0, 0, Math.min(bx, by));
        c.restore();
      });
    });
  }
  var boyalar = {};
  function boyali(d, r) {
    if (r[0] === 255 && r[1] === 255 && r[2] === 255) return d.t;
    var im = d.w + 'x' + d.h + r.join() + d.t.toDataURL().length; if (boyalar[im]) return boyalar[im];
    var t = document.createElement('canvas'), c = t.getContext('2d'); t.width = d.w; t.height = d.h; c.drawImage(d.t, 0, 0); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(' + r.join() + ')'; c.fillRect(0, 0, d.w, d.h); c.globalCompositeOperation = 'destination-in'; c.drawImage(d.t, 0, 0);
    return boyalar[im] = t;
  }

  function hudKatmani(tz, d) {
    var k = tz.arac.sec('.oyun', tz.kutu), t = tz.hudTuvali, l = d && d.ben.hud || [];
    if (!t) { if (!l.length) return; t = tz.hudTuvali = document.createElement('canvas'); t.className = 'oy-hud'; t.setAttribute('role', 'img'); tz.arac.sec('.oy-alt', k).before(t); if ('ResizeObserver' in window) new ResizeObserver(function () { hudKatmani(tz, tz.hudAnlik); }).observe(k); }
    tz.hudAnlik = d;
    var im = JSON.stringify(l) + k.clientWidth + 'x' + k.clientHeight; if (im === tz.hudImza) return;
    tz.hudImza = im; t.hidden = !l.length;
    var y = Math.min(2, window.devicePixelRatio || 1), W = k.clientWidth, H = k.clientHeight, c = t.getContext('2d');
    t.width = W * y; t.height = H * y; c.setTransform(y, 0, 0, y, 0, 0);
    hudCiz(c, W, H, Math.min(342, W * 0.96) / 182, l);      // hızlı çubuk 182 arayüz pikselidir
    t.setAttribute('aria-label', 'HUD: ' + l.map(function (s) { return s.id + ' (' + s.morflar.map(function (m) { return m.g ? m.g.yazi || m.g.doku || m.g.tur : 'boş'; }).join(', ') + ')'; }).join('; '));
  }

  // ---- Ses: her dosya adına kendi küçük ezgisi ----

  var ses = { ac: null, l: {} };
  var EZGI = [[0, 4, 7, 12, 7, 4, 9, 7], [0, 3, 7, 10, 12, 10, 7, 3], [0, 5, 9, 12, 9, 5, 7, 4], [0, 2, 7, 9, 14, 9, 7, 2]];
  function karma(s) { var n = 7; for (var i = 0; i < s.length; i++) n = n * 31 + s.charCodeAt(i) | 0; return Math.abs(n); }
  function sesAcik(tz) { var b = tz.arac.sec('.tz-ses', tz.kutu); return !!b && b.getAttribute('aria-pressed') === 'true'; }
  function sesler(tz, l) {
    var acik = sesAcik(tz), var_ = {};
    l.forEach(function (s) { var_[s.h] = s; });
    if (l.length && acik && !ses.ac) { var K = window.AudioContext || window.webkitAudioContext; if (K) { try { ses.ac = new K(); } catch (e) { return; } } }
    if (!ses.ac) return;
    var t = ses.ac.currentTime;
    for (var h in ses.l) if (!var_[h] || !acik) { ses.l[h].g.gain.setTargetAtTime(0, t, 0.04); clearInterval(ses.l[h].z); (function (g) { setTimeout(function () { g.disconnect(); }, 400); })(ses.l[h].g); delete ses.l[h]; }
    if (!acik) return;
    l.forEach(function (s) {
      var v = ses.l[s.h];
      if (!v) {
        var g = ses.ac.createGain(), no = karma(s.ad), ez = EZGI[no % EZGI.length], kok = 196 * Math.pow(2, (no >> 3) % 6 / 12), i = 0, sira = ses.ac.currentTime + 0.05; g.gain.value = 0; g.connect(ses.ac.destination);
        v = ses.l[s.h] = { g: g, z: setInterval(calar, 100) }; calar();
        ses.ac.resume();
      }
      function calar() {
        while (sira < ses.ac.currentTime + 0.35) {
          [ez[i % 8], i % 8 === 0 ? -12 : null].forEach(function (n) {
            if (n === null) return;
            var o = ses.ac.createOscillator(), z = ses.ac.createGain(); o.type = 'triangle'; o.frequency.value = kok * Math.pow(2, n / 12) * s.perde; z.gain.setValueAtTime(0, sira); z.gain.linearRampToValueAtTime(0.16, sira + 0.02); z.gain.exponentialRampToValueAtTime(0.001, sira + 0.55); o.connect(z); z.connect(g); o.start(sira); o.stop(sira + 0.6);
          });
          sira += 0.28 / s.perde; i++;
        }
      }
      v.g.gain.setTargetAtTime(s.guc * 0.5, ses.ac.currentTime, 0.08);
    });
  }
  var dinlenen = [];
  /** Sesler panelindeki Dinle. Sayfanın sesi kapalıysa false. */
  function dinle(ad) { dinlenen = ad ? [{ h: 'panel', no: 0, ad: ad, guc: 0.7, dongu: false, perde: 1 }] : []; if (tz_) sesler(tz_, calan()); return !!tz_ && sesAcik(tz_); }
  function calan() { var d = tz_ && tz_.oyun && tz_.oyun.d; return (d && d.calan || []).concat(dinlenen); }
  /** Sessiz de izlenebilsin: çalan her dosyanın adı ve düzeyi ekranda durur. */
  function sesYazisi(tz, l) {
    var k = tz.calanlar, a = tz.arac; if (!k) { if (!l.length) return; k = tz.calanlar = a.yap('ul', 'oy-calan'); k.setAttribute('aria-label', 'Çalan sesler'); a.sec('.oy-ust', tz.kutu).after(k); }
    var im = l.map(function (s) { return s.h + s.guc; }).join(); if (im === tz.calanImza) return; tz.calanImza = im;
    while (k.children.length > l.length) k.lastChild.remove();
    l.forEach(function (s, i) {
      var e = k.children[i]; if (!e) { e = a.yap('li'); e.append(a.yap('span'), a.yap('b')); k.append(e); }
      e.firstChild.textContent = '♪ ' + s.ad + (s.dongu ? ' (döngü)' : ''); e.lastChild.style.setProperty('--guc', s.guc); e.title = 'Ses düzeyi %' + Math.round(s.guc * 100);
    });
  }

  // ---- Kamera sahnesi ----

  function kamera(tz, c) {
    var s = tz.oyun.sahne; if (!s.yonet) return;
    var kutu = tz.arac.sec('.oyun', tz.kutu);
    if (c && tz.cekim !== c.no) {
      tz.cekim = c.no; kutu.classList.add('cekimde');
      var l = c.kare, son = c.sure, geri = c.yas;
      s.yonet(function (ms) {
        var t = Math.min(son, ms / 50 + geri), i = 0; while (i < l.length - 1 && l[i + 1][0] <= t) i++;
        var a = l[i], b = l[i + 1] || a, k = b[0] > a[0] ? Math.min(1, (t - a[0]) / (b[0] - a[0])) : 0; k = k * k * (3 - 2 * k);
        function n(j) { return a[j] + (b[j] - a[j]) * k; }
        return { x: n(1), y: n(2), z: n(3), yon: n(4), egim: n(5), uzak: 0 };
      });
    } else if (!c && tz.cekim) {
      tz.cekim = null; kutu.classList.remove('cekimde');
      if (s.d) { s.yon = s.d.ben.yaw; s.egim = s.d.ben.pitch || 0; }      // sahneden sonra script nereye baktırdıysa
      s.yonet(null); s.birakma = null; s.gonderilen = [s.yon, s.egim];      // geri dönüş anlıktır, oyundaki ışınlanma gibi
    }
  }

  (window.BootEk = window.BootEk || []).push({
    kur: function (tz, adim) {
      var s = tz.oyun.sahne, o = adim && adim.ortam || {};
      tz_ = tz; durum = {}; dinlenen = []; tz.cekim = null; tz.arac.sec('.oyun', tz.kutu).classList.remove('cekimde');
      sesler(tz, []); sesYazisi(tz, []); hudKatmani(tz, null);
      if (s.yonetici && s.yonet) s.yonet(null);
      if (s.gorusDegis) s.gorusDegis(o.gorus || 0);
      if (s.s && !s.s.bolgeli) {      // kod adımındaki bölgelerin çerçevesi
        var eski = s.s.cizgiler; s.s.bolgeli = true;
        s.s.cizgiler = function () { var l = eski && eski(), d = tz.oyun.d; if (l || !d || !d.bolgeler) return l; return d.bolgeler.map(function (b) { return { tur: 'box', x: b.x, y: 65, z: b.z, bx: b.r, by: 1, bz: b.r, renk: '#5bbf6a' }; }); };
      }
    },
    anlik: function (tz, d) { yaziKatmani(tz.oyun.sahne); hudKatmani(tz, d); sesler(tz, (d.calan || []).concat(dinlenen)); sesYazisi(tz, d.calan || []); kamera(tz, d.ben.cekim); },
    olay: function (tz, e) {
      var d = tz.oyun.d, s = tz.oyun.sahne;
      if (e.t === 'goruntu' && s.dikkat && d && e.kime.indexOf(d.ben.uuid) >= 0) s.dikkat(e.x, e.y, e.z);
    },
    tikla: function (tz, tus, n) {
      if (tz.panelli || tus !== 2 || !n || !n.varlik || !((tz.adim || {}).ortam || {}).npcler || !tz.oyun.sahne.npcMi(n.varlik)) return;
      tz.olay({ tur: 'npc', uuid: n.varlik }); return true;
    },
    /** "npcTik": NPC'ye sağ tıkla. "hasarAl": zombi vursun. "fonk:giris:Köye gir": scriptin o fonksiyonu. "yuru": ortam.yerler düğmeleri. */
    dugme: function (tz, ad, k) {
      var a = tz.arac, o = tz.adim.ortam || {}, f = /^fonk:(\w+):(.+)$/.exec(ad);
      function d(yazi, p, is) { var b = a.dugme('tz-tetik', yazi, is); b.dataset.p = p; k.appendChild(b); }
      if (f) { d(f[2], 'fonk/' + f[1], function () { tz.olay({ tur: 'cagir', fonksiyon: f[1] }); }); return true; }
      if (ad === 'npcTik') { (o.npcler || []).forEach(function (n) { d((n.ad || n.npc).replace(/§./g, '') + ': sağ tıkla', 'npcTik/' + n.npc, function () { var v = tz.oyun.d.varliklar.filter(function (x) { return x.npc === n.npc; })[0]; tz.olay({ tur: 'npc', uuid: v && v.uuid }); }); }); return true; }
      if (ad === 'hasarAl') { d('Zombi sana vursun', 'hasarAl', function () { tz.olay({ tur: 'hasarAl', fonksiyon: o.hasarFonksiyonu }); }); return true; }
      if (ad === 'yuru' && !tz.panelli) { (o.yerler || []).forEach(function (y, i) { d(y[0], 'yer/' + i, function () { tz.yolla({ t: 'git', x: y[1], z: y[2], kod: o.bolgeler ? tz.ed.deger() : null }, !!o.bolgeler); }); }); return true; }
    }
  });

  window.Gorunum3b = { hudCiz: hudCiz, doku: doku, onden: onden, dinle: dinle };
})();
