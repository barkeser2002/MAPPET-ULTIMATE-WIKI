/* Mappet Bootcamp: createUI penceresini taklit oyunun üstüne çizer; fare, dokunma ve klavyeyle kullanılır.

   Ne olacağına uiistemci.js karar verir, burası yalnız gösterir. Ölçü birimi Minecraft pikselidir (--o kat
   büyütülür). Renkler ve yazı tipi temsilidir. arayuz.js'in BootEk kancasına takılır.
   Parçaların data-p adı "ui/" + id'dir; listede "ui/liste/2" üçüncü satırdır. id'si olmayan yazı ve düğmenin
   adı üstündeki yazıdır: "ui/#Köy". */
(function () {
  'use strict';

  var I = window.UIIstemci, SEBEP = { 0: 'alt', 1: 'ust', 2: 'sag', 3: 'sol' };

  function yap(ad, sinif) { var e = document.createElement(ad); if (sinif) e.className = sinif; return e; }
  function rgb(n, a) { return 'rgba(' + [n >> 16 & 255, n >> 8 & 255, n & 255, a === undefined ? 1 : a].join() + ')'; }
  function argb(n) { return rgb(n, (n >>> 24) / 255); }
  /** Saydamlığı yazılmamış renk yazıda ve çubukta tam görünür. */
  function dolu(n) { return n >>> 24 ? argb(n) : rgb(n); }

  // ---- Simgeler: McLib simge adları, kendi çizimlerimiz (16 x 16) ----

  var SIMGE = {
    gear: 'M7 1h2v2l2 1 1-1 2 2-1 1 1 2h1v2h-2l-1 2 1 1-2 2-1-1-2 1v1H7v-2l-2-1-1 1-2-2 1-1-1-2H1V7h2l1-2-1-1 2-2 1 1 1-1zM6 6v4h4V6z', close: 'M3 5l2-2 3 3 3-3 2 2-3 3 3 3-2 2-3-3-3 3-2-2 3-3z', add: 'M7 2h2v5h5v2H9v5H7V9H2V7h5z', remove: 'M3 7h10v2H3z',
    more: 'M2 7h3v3H2zM7 7h3v3H7zM12 7h3v3h-3z', search: 'M3 3h7v7H3zM5 5v3h3V5zM10 9l4 4-1 2-5-4z', help: 'M5 2h6v2h1v4h-1v1H9v2H7V7h3V5H6v2H4V4h1zM7 12h2v2H7z', exclamation: 'M7 2h2v8H7zM7 12h2v2H7z', favorite: 'M8 1l2 5h5l-4 3 2 6-5-4-5 4 2-6-4-3h5z',
    sound: 'M2 6h3l4-4v12L5 10H2zM11 5h1v6h-1zM13 3h1v10h-1z', visible: 'M1 8l3-4h8l3 4-3 4H4zM6 6v4h4V6z', invisible: 'M1 8l3-4h8l3 4-3 4H4zM3 13L13 2l1 1L4 14z', edit: 'M11 2l3 3-8 8H3v-3z', locked: 'M4 7V4l2-2h4l2 2v3h1v7H3V7zM6 7h4V5L9 4H7L6 5z', unlocked: 'M4 7V4l2-2h4l2 2h-2L9 4H7L6 5v2h7v7H3V7z',
    refresh: 'M3 3h7V1l4 3-4 3V5H5v3H3zM13 13H6v2l-4-3 4-3v2h5V8h2z', copy: 'M2 2h8v2H4v6H2zM6 6h8v8H6z', paste: 'M3 3h10v11H3zM6 1h4v3H6z', save: 'M2 2h10l2 2v10H2zM5 3v3h5V3zM5 9v4h6V9z', folder: 'M1 4h5l1 2h8v8H1z', file: 'M3 1h7l3 3v11H3z', image: 'M1 3h14v10H1zM3 11h10L9 6l-3 3-1-1z',
    play: 'M4 2l9 6-9 6z', pause: 'M4 2h3v12H4zM9 2h3v12H9z', stop: 'M3 3h10v10H3z', move_up: 'M8 3l6 7H2z', move_down: 'M8 13L2 6h12z', move_left: 'M3 8l7-6v12z', move_right: 'M13 8L6 14V2z', bubble: 'M1 2h14v9H7l-4 4v-4H1z', bookmark: 'M4 1h8v14l-4-4-4 4z', block: 'M2 4l6-3 6 3v8l-6 3-6-3zM8 7v7l5-3V5z', wrench: 'M10 1l1 3 3 1-3 3-2-1-6 7-2-2 7-6-1-2z',
    download: 'M7 1h2v7h3l-4 4-4-4h3zM2 13h12v2H2z', upload: 'M7 11V5H4l4-4 4 4H9v6zM2 13h12v2H2z', graph: 'M1 13h14v2H1zM2 8h3v4H2zM6 4h3v8H6zM10 6h3v6h-3z', maximize: 'M2 2h12v12H2zM4 5v7h8V5z', minimize: 'M2 12h12v2H2z', server: 'M2 2h12v5H2zM2 9h12v5H2z'
  };
  var GERCEK = ' none gear more saved save add dupe remove pose filter move_up move_down locked unlocked copy paste cut refresh download upload server folder image edit material close limb code move_left move_right help left_handle main_handle right_handle reverse block favorite visible invisible play pause maximize minimize stop fullscreen all_directions sphere shift_to shift_forward shift_backward move_to graph wrench exclamation leftload rightload bubble file processor maze bookmark sound search checkboard disabled cursor ';
  function simge(ad, renk) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p;
    s.setAttribute('viewBox', '0 0 16 16'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'ui-simge');
    ad = String(ad);
    if (GERCEK.indexOf(' ' + ad + ' ') < 0 || ad === 'none') return s;      // Mappet de tanımadığı adda boş çizer
    p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', SIMGE[ad] || 'M2 2h12v12H2zM4 4v8h8V4z'); p.setAttribute('fill-rule', 'evenodd');
    p.style.fill = renk || '#fff'; s.appendChild(p);
    return s;
  }

  /** Morph önizlemesi: w x h Minecraft pikseli tuvalde dönen figür. 3B çizici yoksa önden bakan düz resmi. */
  function figur(t, g, w, h, n) {
    var S3 = window.BootSahne3b;
    if (S3 && S3.portre && g && !/^(yok|yazi|resim)$/.test(g.tur)) {
      t.width = Math.max(1, Math.round(w * n.kat)); t.height = Math.max(1, Math.round(h * n.kat));
      if (S3.portre(t, { tur: g.tur, renk: g.renk, kolYukari: g.kol, boy: g.olcek, v: { uuid: 'portre' + n.no, gorunus: g, yaw: n.yaw } }, n)) return;
    }
    duzFigur(t, g, w, h, n);
  }
  function duzFigur(t, g, w, h, n) {
    var c = t.getContext('2d'), O = 2, uzak = Math.max(0.3, n.uzak), k = h / (2 * Math.tan((n.fov || 70) * Math.PI / 360) * uzak), y = n.konum || [0, 1, 0], a = n.yaw * Math.PI / 180, e = Math.cos(a);
    t.width = Math.max(1, w * O); t.height = Math.max(1, h * O); c.imageSmoothingEnabled = false;
    if (!g || g.tur === 'yok') return;
    c.translate(t.width / 2 - y[0] * k * O, t.height / 2 + y[1] * k * O);
    if (g.tur === 'blok') { var r = new Image(); r.onload = function () { c.imageSmoothingEnabled = false; c.drawImage(r, -k * O * 0.7, -k * O * 1.4, k * O * 1.4, k * O * 1.4); }; r.src = window.BootSimge.simge(g.blok); return; }
    if (g.tur === 'resim') { var d = window.Gorunum3b.doku(g.doku), b = k * O / d.uzun; c.drawImage(d.t, -d.w * b / 2, -d.h * b, d.w * b, d.h * b); return; }
    c.scale(0.45 + 0.55 * Math.abs(e), 1);
    window.Gorunum3b.onden(c, g, 0, 0, k * O);
    if (e < 0 && g.tur === 'player') { var p = k * O / 16 * (g.olcek || 1); c.fillStyle = (g.renk || {}).sac || '#4a3020'; c.fillRect(-4 * p, -32 * p, 8 * p, 7 * p); }      // arkası dönük: yüz yok
  }

  // ---- Resimler ve gölge ----

  /** Kendi çizdiğimiz arayüz dokuları; ötekileri gorunum3b.js verir. */
  var DOKU = {
    ahsap: function (c) {      // 16 x 16 döşenen tahta: iki kalas, damar çizgileri ve çivi
      var d = '7a5230 6e4829 805735 74492a 6a4426 7d5432 724b2b 4a2f1a'.split(' ');
      for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++) { var s = y % 8, k = s === 7 ? 7 : (s * 3 + (x + (y > 7 ? 5 : 0) >> 2) * (s % 3 + 1)) % 7; if (s < 7 && x === (y > 7 ? 11 : 3)) k = 7; c.fillStyle = '#' + d[k]; c.fillRect(x, y, 1, 1); }
      c.fillStyle = '#c9a57a'; [[5, 3], [13, 11]].forEach(function (p) { c.fillRect(p[0], p[1], 1, 1); });
    }
  }, boyalar = {};
  function dokuTuvali(ad) {
    if (!DOKU[ad]) return window.Gorunum3b ? window.Gorunum3b.doku(ad).t : yap('canvas');
    var t = yap('canvas'); t.width = t.height = 16; DOKU[ad](t.getContext('2d')); return t;
  }
  /** Rengi beyaz değilse resim o renkle çarpılır. */
  function boyali(ad, renk) {
    var im = ad + (renk & 0xffffff), t = dokuTuvali(ad), b, c;
    if (boyalar[im]) return boyalar[im];
    b = yap('canvas'); b.width = t.width; b.height = t.height; c = b.getContext('2d'); c.drawImage(t, 0, 0);
    if ((renk & 0xffffff) !== 0xffffff) { c.globalCompositeOperation = 'multiply'; c.fillStyle = rgb(renk); c.fillRect(0, 0, b.width, b.height); c.globalCompositeOperation = 'destination-in'; c.drawImage(t, 0, 0); }
    return boyalar[im] = b.toDataURL();
  }
  /** Ortası dolu, kenarları yay kadar dışarı taşıp ikinci renge dönen gölge. */
  function golge(e, x, y, w, h, yay, a, b) {
    function duz(yon, yer, gen, boy) { return 'linear-gradient(' + yon + ',' + a + ',' + b + ') ' + yer + '/' + gen + 'px ' + boy + 'px no-repeat'; }
    function kose(dik, yat) { return 'radial-gradient(' + yay + 'px ' + yay + 'px at ' + dik + ',' + a + ',' + b + ') ' + yat + '/' + yay + 'px ' + yay + 'px no-repeat'; }
    e.style.cssText = 'left:' + (x - yay) + 'px;top:' + (y - yay) + 'px;width:' + (w + 2 * yay) + 'px;height:' + (h + 2 * yay) + 'px';
    e.style.background = ['linear-gradient(' + a + ',' + a + ') center/' + w + 'px ' + h + 'px no-repeat', duz('to top', 'center top', w, yay), duz('to bottom', 'center bottom', w, yay), duz('to left', 'left center', yay, h), duz('to right', 'right center', yay, h),
      kose('100% 100%', 'left top'), kose('0 100%', 'right top'), kose('100% 0', 'left bottom'), kose('0 0', 'right bottom')].join(',');
  }

  // ---- Pencere ----

  function Pencere(tz) {
    var self = this, k = this.k = yap('div', 'oy-panel');
    this.tz = tz; this.a = tz.arac; this.no = null; this.e = {}; this.bild = {};
    this.kutu = this.a.sec('.oyun', tz.kutu);
    k.hidden = true; k.tabIndex = -1; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', 'Oyundaki pencere');
    this.karart = yap('div', 'oy-karart'); this.karart.hidden = true;
    this.kutu.insertBefore(this.karart, this.a.sec('.oy-sohbet', this.kutu)); this.kutu.appendChild(k);
    k.addEventListener('keydown', function (o) { self.tus(o); });
    k.addEventListener('pointermove', function (o) { self.gez(o); });
    k.addEventListener('pointerleave', function () { self.gez(null); });
    k.addEventListener('contextmenu', function (o) { o.preventDefault(); if (self.ist) self.menuAc(o); });
    ['pointerdown', 'click', 'wheel'].forEach(function (t) { k.addEventListener(t, function (o) { o.stopPropagation(); if (t === 'pointerdown' && self.menu && !self.menu.contains(o.target)) self.menuKapat(); }, { passive: true }); });
    if ('ResizeObserver' in window) new ResizeObserver(function () { if (self.ist) self.ciz(); }).observe(this.kutu);
    this.saat = 0;
  }

  Pencere.prototype = {
    guncelle: function (u) {
      var self = this, yeni = u && u.no !== this.no;
      if (!u) { if (this.ist) this.kapa(); return; }
      if (yeni) {
        this.kapa(true); this.no = u.no; this.e = {}; this.bild = {};
        this.ist = new I(u, { saat: function () { return performance.now(); }, yolla: function (p) { self.tz.yolla({ t: 'arayuz', paket: p }, true); } });
        this.kur(u); this.acik(true);
      } else this.ist.guncelle(u);
      this.ciz(); this.bildirimler(u.bildirim || []);
      if (this.tz.adim.ortam && this.tz.adim.ortam.paketSay) this.say.textContent = 'Güncelleme paketi: ' + (u.giden || 0);
      if (yeni) { this.dongu(); if (!/^(TEXTAREA|INPUT)$/.test((document.activeElement || {}).tagName)) this.k.focus({ preventScroll: true }); }
    },
    acik: function (b) {
      this.tz.kutu.classList.toggle('ui-acik', b); this.kutu.classList.toggle('ui-acik', b); this.kutu.classList.toggle('ui-pencere', b); this.k.hidden = !b; if (!b) this.karart.hidden = true;
      if (b && this.tz.oyun.sahne.birak) this.tz.oyun.sahne.birak();
    },
    kapa: function (yenisi) { clearInterval(this.saat); this.saat = 0; this.ist = null; this.no = null; this.menuKapat(); this.k.replaceChildren(); if (!yenisi) this.acik(false); },
    /** Esc ya da düğme: gecikmesi dolmamış yazı oyundaki gibi kaybolur. */
    cik: function () { this.tz.yolla({ t: 'arayuz', kapat: true }, true); },

    kur: function (u) {
      var self = this, x;
      this.karart.hidden = !u.arka;
      this.ic = yap('div', 'ui-ic'); this.sag = yap('div', 'ui-bildirim'); this.ip = yap('p', 'ui-ipucu'); this.ip.hidden = true; this.say = yap('p', 'ui-say'); this.sag.setAttribute('aria-live', 'polite');
      if (u.gecis && u.gecis.ad) { this.ic.classList.add('g-' + u.gecis.ad); this.ic.style.animationDuration = u.gecis.sure + 'ms'; }
      x = yap('button', 'ui-kapat'); x.type = 'button'; x.dataset.p = 'ui-kapat';
      if (u.kapanir) { x.innerHTML = 'Kapat<span> (Esc)</span>'; x.addEventListener('click', function () { self.cik(); }); }
      else { x.textContent = 'Esc kapalı: oyunu baştan kur'; x.addEventListener('click', function () { self.tz.yolla({ t: 'sifirla' }); }); }
      this.k.replaceChildren(this.ic, this.sag, this.ip, this.say, x);
    },
    /** Gecikmeli değerler ve sunucuya gidecek paketler için küçük saat. */
    dongu: function () { var self = this; clearInterval(this.saat); this.saat = setInterval(function () { if (self.ist) self.ist.tik(); }, 25); },

    // ---- Çizim ----

    ciz: function () {
      var g = this.kutu.clientWidth, y = this.kutu.clientHeight, self = this, i = this.ist, o, gor = {}, kaplar = {};
      if (!i || !g || !y) return;
      o = this.o = this.olcek(g, y);
      this.k.style.setProperty('--o', o);
      i.yerlestir(Math.floor(g / o), Math.floor(y / o)).forEach(function (a) {
        var n = a.n, e, kap, u;
        if (n === i.kok) return;
        if (!i.gorunurMu(a) || n.tur === 'sound') return;
        for (u = a.ust; u && !u.n.kaydir; u = u.ust);
        kap = u ? kaplar[u.n.no] : { e: self.ic, x: 0, y: 0 };
        if (!kap) return;
        if (n.tur === 'layout' && !n.kaydir) return;
        gor[n.no] = 1;
        e = self.e[n.no] || (self.e[n.no] = self.eleman(n));
        if (e.kok.parentNode !== kap.e) kap.e.appendChild(e.kok);
        e.a = a;
        e.kok.style.left = (a.x - kap.x) * o + 'px'; e.kok.style.top = (a.y - kap.y) * o + 'px'; e.kok.style.width = Math.max(0, a.w) * o + 'px'; e.kok.style.height = Math.max(0, a.h) * o + 'px';
        if (n.tur === 'layout') { kaplar[n.no] = { e: e.ic, x: a.x, y: a.y }; e.ic.style[n.yatay ? 'width' : 'height'] = Math.max(a.boyu, n.yatay ? a.w : a.h) * o + 'px'; e.ic.style[n.yatay ? 'height' : 'width'] = '100%'; }
        e.tazele(n, a, i.acikMi(a));
        if (!n.id && n.goz !== undefined && n.tur !== 'layout') e.kok.dataset.p = 'ui/#' + self.duz(n.goz).slice(0, 60);
        if (e.canli && JSON.stringify(n.can) !== e.can) { e.can = JSON.stringify(n.can); self.girCan(e.kok, n, performance.now() - e.dogum); }
      });
      for (var no in this.e) if (!gor[no] && this.e[no].kok.parentNode) this.e[no].kok.remove();
      this.sirala(); this.kapatYeri(o);
    },
    /** Oyun ekrana en az 320 x 240 piksel sığdırır. Alçak alanda yazı okunsun diye 1.35'in altına yalnız pencere sığmıyorsa inilir. */
    olcek: function (g, y) {
      var i = this.ist, o = Math.max(1.35, Math.min(3, g / 320, y / 240)), alt = Math.max(1, Math.min(o, y / 240)), n;
      function sigar(o) { var W = Math.floor(g / o), H = Math.floor(y / o); return i.yerlestir(W, H).every(function (a) { for (var u = a.ust; u; u = u.ust) if (u.n.kaydir) return true; return a.n === i.kok || a.n.tur === 'sound' || !i.gorunurMu(a) || a.y >= 0 && a.y + a.h <= H; }); }
      for (n = o; n > alt; n -= 0.1) if (sigar(n)) return n;
      return alt < o && sigar(alt) ? alt : o;
    },
    /** Sayfanın Kapat düğmesi pencerenin basılan bir parçasını örtüyorsa boş bir köşeye geçer. */
    kapatYeri: function (o) {
      var k = this.a.sec('.ui-kapat', this.k), G = this.kutu.clientWidth, Y = this.kutu.clientHeight, w, h, l;
      if (!k) return;
      w = k.offsetWidth + 12; h = k.offsetHeight + 12;
      l = this.ist.liste.filter(function (a) { return /^(button|icon|toggle|textbox|textarea|trackpad|list|item|click)$/.test(a.n.tur) && a.w > 0 && a.h > 0; }, this).filter(this.ist.gorunurMu, this.ist).map(this.ist.ekranYeri, this.ist);
      k.dataset.kose = ['', 'sol', 'alt', 'sol alt'].filter(function (s) {
        var x = /sol/.test(s) ? 0 : G - w, y = /alt/.test(s) ? Y - h : 0;
        return !l.some(function (r) { return r.x * o < x + w && (r.x + r.w) * o > x && r.y * o < y + h && (r.y + r.h) * o > y; });
      })[0] || '';
    },
    /** Sonra eklenen üstte durur: gizlenip görünen bileşen de kendi sırasına döner. */
    sirala: function () {
      var self = this, son = {};
      this.ist.liste.forEach(function (a) {
        var e = self.e[a.n.no], kap = e && e.kok.parentNode, once;
        if (!kap) return;
        once = son[kap.dataset.kap || '-'];
        if (once ? once.nextSibling !== e.kok : kap.firstChild !== e.kok) kap.insertBefore(e.kok, once ? once.nextSibling : kap.firstChild);
        son[kap.dataset.kap || '-'] = e.kok;
      });
    },
    yazi: function (kutu, s, n) {
      var imza = s + '|' + n.renk + '|' + n.golge;
      if (kutu.dataset.imza === imza) return;
      kutu.dataset.imza = imza; kutu.replaceChildren(this.a.renkli(s));
      kutu.style.color = n.renk === null || n.renk === undefined ? '' : dolu(n.renk); kutu.style.textShadow = n.golge === false ? 'none' : '';
    },

    /** Bileşenin ekrandaki hali: { kok, tazele(n, a, acik) }. */
    eleman: function (n) {
      var self = this, i = this.ist, e = { kok: null, tazele: null }, k, ic, id = n.id;
      function degisti() { self.ciz(); }
      function adla(x, ek) { if (id) x.dataset.p = 'ui/' + id + (ek === undefined ? '' : '/' + ek); }
      if (n.tur === 'layout') {
        k = yap('div', 'ui-kay' + (n.yatay ? ' yatay' : '')); ic = e.ic = yap('div', 'ui-kayic'); ic.dataset.kap = n.no; k.appendChild(ic); k.tabIndex = 0; if (id) k.dataset.p = 'ui/' + id;
        k.addEventListener('scroll', function () { i.kay[n.no] = (n.yatay ? k.scrollLeft : k.scrollTop) / self.o; self.ip.hidden = true; }, { passive: true });
        e.tazele = function (n) { if (n.kay && n.kay.no !== e.kayNo) { e.kayNo = n.kay.no; k[n.yatay ? 'scrollLeft' : 'scrollTop'] = n.kay.nereye === 'son' ? 1e6 : n.kay.nereye * self.o; } };
      } else if (n.tur === 'button' || n.tur === 'icon') {
        k = yap('button', n.tur === 'icon' ? 'ui-ikon' : 'ui-dugme'); k.type = 'button'; adla(k); ic = yap('span'); if (n.tur === 'button') k.appendChild(ic);
        k.addEventListener('click', function () { if (n.basCan) self.canlandir(k, 'bas'); i.bas(n); degisti(); });
        e.tazele = function (n, a, acik) {
          k.disabled = !acik; k.classList.toggle('boysuz', a.h <= 0 || a.w <= 0);
          if (n.tur === 'icon') { if (k.dataset.imza !== n.simgeGoz) { k.dataset.imza = n.simgeGoz; k.replaceChildren(simge(n.simgeGoz)); k.setAttribute('aria-label', self.duz(n.ipGoz) || n.simgeGoz); } return; }
          self.yazi(ic, n.goz, n); k.classList.toggle('zeminsiz', !n.zeminli);
          k.style.setProperty('--z', n.zemin !== undefined && n.zemin !== null && n.zemin >= 0 ? rgb(n.zemin) : '#0088ff');
        };
      } else if (n.tur === 'toggle') {
        k = yap('button', 'ui-anahtar'); k.type = 'button'; k.setAttribute('role', 'switch'); adla(k); ic = yap('span'); k.append(ic, yap('i'));
        k.addEventListener('click', function () { if (n.basCan) self.canlandir(k, 'bas'); i.cevir(n); degisti(); });
        e.tazele = function (n, a, acik) { k.disabled = !acik; k.setAttribute('aria-checked', n.durum); self.yazi(ic, n.goz, n); k.classList.toggle('boysuz', a.h <= 0); };
      } else if (n.tur === 'textbox' || n.tur === 'textarea') {
        k = yap(n.tur === 'textarea' ? 'textarea' : 'input', 'ui-kutu'); if (n.tur === 'textbox') k.type = 'text'; adla(k); k.spellcheck = false; k.autocomplete = 'off'; k.autocapitalize = 'off'; k.setAttribute('aria-label', self.duz(n.ipGoz) || id || 'Yazı kutusu');
        k.addEventListener('input', function () { i.yaz(n, k.value); degisti(); });
        e.tazele = function (n, a, acik) { if (n.enCok) k.maxLength = n.enCok; k.disabled = !acik; if (k.value !== n.yazi) k.value = n.yazi; k.classList.toggle('zeminsiz', !n.zeminli); k.style.color = n.renk === null ? '' : dolu(n.renk); k.classList.toggle('boysuz', a.h <= 0); };
      } else if (n.tur === 'trackpad') { k = this.sayiKutusu(n, e, adla, degisti);
      } else if (n.tur === 'list') { k = this.liste(n, e, adla, degisti);
      } else if (n.tur === 'item') {
        k = yap('button', 'ui-esya'); k.type = 'button'; adla(k); k.addEventListener('click', function () { self.esyaAc(n, k); });      // id'siz göz de açılır, yalnız haber yollamaz
        e.tazele = function (n, a, acik) {
          var s = JSON.stringify(n.esya), S = self.a.simge, r; k.disabled = !acik;
          if (k.dataset.imza === s) return;
          k.dataset.imza = s; k.replaceChildren(); k.removeAttribute('title');
          if (n.esya) { r = new Image(); r.src = S.simge(n.esya.id); r.alt = self.duz(n.esya.ad || S.ad(n.esya.id)) + (n.esya.n > 1 ? ' x' + n.esya.n : ''); k.title = r.alt; k.appendChild(r); if (n.esya.n > 1) { var b = yap('b'); b.textContent = n.esya.n; k.appendChild(b); } } else if (id) k.setAttribute('aria-label', 'Boş göz: eşya seç');
        };
      } else if (n.tur === 'morph') {
        // Oyundaki gibi: sürükleyince döner, tekerlekle yaklaşır. Dönüş oyuncunun ekranında kalır, sunucuya gitmez.
        k = yap('canvas', 'ui-morph'); k.setAttribute('role', 'img'); adla(k);
        var tut = null, bak = { yaw: n.donus ? n.donus[1] : 0, pitch: n.donus ? n.donus[0] : 0, uzak: null };
        var boya = function () { var m = e.n, a = e.a; if (a) figur(k, m.morph && m.morph.gor, a.w, a.h, { uzak: bak.uzak === null ? m.uzak : bak.uzak, fov: m.fov, konum: m.konum, yaw: bak.yaw, pitch: bak.pitch, no: m.no, kat: self.o * (window.devicePixelRatio || 1) }); };
        k.addEventListener('pointerdown', function (o) { tut = { x: o.clientX, y: bak.yaw }; k.setPointerCapture(o.pointerId); });
        k.addEventListener('pointermove', function (o) { if (tut) { bak.yaw = tut.y + (o.clientX - tut.x) / self.o * 2; boya(); } });
        ['pointerup', 'pointercancel'].forEach(function (t) { k.addEventListener(t, function () { tut = null; }); });
        k.addEventListener('wheel', function (o) { o.preventDefault(); bak.uzak = Math.max(0.5, Math.min(20, (bak.uzak === null ? e.n.uzak : bak.uzak) + (o.deltaY > 0 ? 0.25 : -0.25))); boya(); }, { passive: false });
        e.tazele = function (n, a) {
          var s = JSON.stringify([n.morph, n.uzak, n.fov, n.konum, n.donus, a.w, a.h]); if (k.dataset.imza === s) return;
          if (k.dataset.imza) { bak.uzak = null; if (n.donus) { bak.yaw = n.donus[1]; bak.pitch = n.donus[0]; } }
          k.dataset.imza = s; e.n = n; e.a = a; boya(); k.setAttribute('aria-label', n.morph ? 'Morph önizlemesi' : 'Morph yok');
        };
      } else if (n.tur === 'click') {
        k = yap('div', 'ui-alan'); adla(k); k.dataset.duz = 1;
        k.addEventListener('pointerdown', function (o) { if (o.pointerType !== 'touch') bas(o); }); k.addEventListener('click', function (o) { if (o.pointerType === 'touch' || !o.pointerType && !o.detail) bas(o); });
        var bas = function (o) { var r = k.getBoundingClientRect(); if (id && e.acik) { i.alan(n, Math.floor((o.clientX - r.left) / self.o), Math.floor((o.clientY - r.top) / self.o), e.a.w, e.a.h, o.button || 0); degisti(); } };
        e.tazele = function (n, a, acik) { e.acik = acik; };
      } else if (n.tur === 'progress') {
        k = yap('div', 'ui-cubuk'); adla(k); k.setAttribute('role', 'progressbar'); var d = yap('i'); ic = yap('span'); k.append(d, ic);
        e.tazele = function (n) { k.style.background = n.zeminli ? dolu(n.yol) : 'none'; d.style.background = n.cubuk === null ? '#0088ff' : dolu(n.cubuk); d.style.transition = n.yumusak ? '' : 'none'; d.style.width = n.dikey ? '100%' : n.oran * 100 + '%'; d.style.height = n.dikey ? n.oran * 100 + '%' : '100%'; k.setAttribute('aria-valuenow', Math.round(n.oran * 100)); self.yazi(ic, n.goz, n); };
      } else if (n.tur === 'graphics') { k = yap('div', 'ui-cizim'); adla(k); e.tazele = function (n, a) { self.sekiller(k, n, a); };
      } else if (n.tur === 'text') {
        k = yap('div', 'ui-metin'); adla(k);
        e.tazele = function (n, a) {
          var s = n.goz + '|' + a.w + '|' + n.renk + '|' + n.golge + '|' + n.yx;
          if (k.dataset.imza === s) return;
          k.dataset.imza = s; k.replaceChildren.apply(k, I.satirlar(n.goz, a.w).map(function (l) { var p = yap('p'), c = yap('span'); self.yazi(c, l, n); yasla(c, n.yx, 0); p.appendChild(c); return p; }));
        };
      } else {
        k = yap('div', 'ui-etiket'); adla(k); ic = yap('span'); k.appendChild(ic);
        e.tazele = function (n) { self.yazi(ic, n.goz, n); yasla(ic, n.yx, n.yy); var z = n.zemin !== undefined && n.zemin !== null && n.zemin >>> 24; ic.classList.toggle('zeminli', !!z); ic.style.background = z ? argb(n.zemin) : ''; };
      }
      e.kok = k; k.classList.add('ui-b');
      if (n.can && n.can.ad) this.girCan(k, n, 0);
      // Saat bileşen açılınca başlar: sonradan verilen animate, tekrar etmiyorsa bitmiş sayılır. Açılırken hareketi olmayana sonradan hiç eklenmez.
      e.canli = !!(n.can && n.can.ad || n.ustCan || n.basCan); e.can = JSON.stringify(n.can); e.dogum = performance.now();
      if (n.ustCan === 'pulse') k.classList.add('ust-pulse');
      return e;
    },
    duz: function (s) { return String(s || '').replace(/§./g, ''); },
    canlandir: function (k, ad) { k.classList.remove('can-' + ad); void k.offsetWidth; k.classList.add('can-' + ad); },
    /** Açılış animasyonu yalnız yazı, düğme, simge ve anahtarda işler; ötekilerde Mappet de yok sayar. */
    girCan: function (k, n, gecen) {
      var c = n.can, self = this;
      k.style.animation = '';
      if (!c || !c.ad || !/^(label|text|button|icon|toggle)$/.test(n.tur)) return;
      if (c.ad === 'typewriter') {
        var bas = performance.now() - gecen, s = setInterval(function () {
          var g = performance.now() - bas - c.gecikme, o = Math.max(0, Math.min(1, (c.tekrar ? g % Math.max(1, c.sure) : g) / Math.max(1, c.sure))), y = n.goz.slice(0, Math.round(n.goz.length * o)), h = k.querySelector('span');
          if (!k.isConnected && g > 200) { clearInterval(s); return; }
          if (h) { h.replaceChildren(self.a.renkli(y)); h.dataset.imza = o >= 1 ? '' : h.dataset.imza; }
          if (o >= 1 && !c.tekrar) clearInterval(s);
        }, 30);
        return;
      }
      k.style.animation = 'ui-' + c.ad + ' ' + Math.max(1, c.ad === 'pulse' && c.tekrar ? 750 : c.sure) + 'ms ' + (c.gecikme - gecen) + 'ms ' + (c.tekrar ? 'infinite' : '1') + ' both cubic-bezier(.2,.8,.3,1)';
    },

    /** Sayı kutusu: iki yanındaki oklar adım kadar değiştirir, ortası sağa sola sürüklenir ya da tıklanıp yazılır. */
    sayiKutusu: function (n, e, adla, degisti) {
      var i = this.ist, k = yap('div', 'ui-sayi'), az = yap('button'), cok = yap('button'), y = yap('input'), bas = null, self = this;
      az.type = cok.type = 'button'; az.textContent = '‹'; cok.textContent = '›'; az.setAttribute('aria-label', 'Azalt'); cok.setAttribute('aria-label', 'Artır'); adla(az, 'az'); adla(cok, 'cok'); adla(y); y.type = 'text'; y.inputMode = 'decimal'; y.setAttribute('aria-label', this.duz(n.ipGoz) || n.id || 'Sayı');
      function koy(v) { i.sayi(n, v); degisti(); }
      az.addEventListener('click', function () { koy(n.deger - n.adim); }); cok.addEventListener('click', function () { koy(n.deger + n.adim); });
      y.addEventListener('pointerdown', function (o) { if (document.activeElement === y || y.disabled) return; bas = { x: o.clientX, v: n.deger, oldu: false }; y.setPointerCapture(o.pointerId); o.preventDefault(); });
      y.addEventListener('pointermove', function (o) { if (!bas) return; var u = (o.clientX - bas.x) / self.o; if (!bas.oldu && Math.abs(u) < 3) return; bas.oldu = true; koy(bas.v + Math.round(u) * n.genlik[o.shiftKey ? 2 : o.altKey ? 1 : 0]); });
      y.addEventListener('pointerup', function () { if (bas && !bas.oldu) { y.focus(); y.select(); } bas = null; }); y.addEventListener('pointercancel', function () { bas = null; });
      y.addEventListener('input', function () { var v = Number(y.value.replace(',', '.')); if (y.value.trim() !== '' && !isNaN(v)) { e.yaziyor = true; koy(v); } });
      y.addEventListener('blur', function () { e.yaziyor = false; self.ciz(); });
      y.addEventListener('keydown', function (o) { if (o.key === 'ArrowUp' || o.key === 'ArrowDown') { o.preventDefault(); o.stopPropagation(); e.yaziyor = false; koy(n.deger + (o.key === 'ArrowUp' ? 1 : -1) * n.adim); } });
      k.append(az, y, cok);
      e.tazele = function (n, a, acik) { az.disabled = cok.disabled = y.disabled = !acik; if (!e.yaziyor) { var v = n.tam ? String(Math.trunc(n.deger)) : String(Math.round(n.deger * 1000) / 1000); if (y.value !== v) y.value = v; } k.classList.toggle('boysuz', a.h <= 0); };
      return k;
    },
    liste: function (n, e, adla, degisti) {
      var self = this, i = this.ist, k = yap('div', 'ui-liste'), imza;
      k.setAttribute('role', 'listbox'); k.tabIndex = 0; adla(k);
      k.addEventListener('keydown', function (o) { var y = { ArrowDown: 1, ArrowUp: -1 }[o.key]; if (!y || !e.acik) return; o.preventDefault(); o.stopPropagation(); var s = Math.max(0, Math.min(n.liste.length - 1, n.secili < 0 ? 0 : n.secili + y)); i.sec(n, s); degisti(); if (k.children[s]) k.children[s].scrollIntoView({ block: 'nearest' }); });
      e.tazele = function (n, a, acik) {
        var y = JSON.stringify(n.liste); e.acik = acik;
        k.style.background = n.zemin === undefined || n.zemin === null ? '' : argb(n.zemin); k.classList.toggle('kapali', !acik);
        if (y !== imza) {
          imza = y;
          k.replaceChildren.apply(k, n.liste.map(function (s, j) { var d = yap('div'); d.setAttribute('role', 'option'); adla(d, j); d.append(self.a.renkli(I.renkle(s))); d.addEventListener('click', function () { if (e.acik) { i.sec(n, j); degisti(); } }); return d; }));
        }
        Array.prototype.forEach.call(k.children, function (d, j) { d.setAttribute('aria-selected', j === n.secili); });
        if (n.kay && n.kay.no !== e.kayNo) { e.kayNo = n.kay.no; k.scrollTop = n.kay.nereye === 'son' ? 1e6 : n.kay.nereye * I.OGE * self.o; }
      };
      return k;
    },

    // ---- Çizilen şekiller ----

    sekiller: function (k, n, a) {
      var self = this, o = this.o, imza = JSON.stringify([n.cizim, a.w, a.h, o]);
      if (k.dataset.imza === imza) return;
      k.dataset.imza = imza;
      k.replaceChildren.apply(k, n.cizim.map(function (g) {
        var e = yap('div', 'ui-s ui-s-' + g.tur), w = Math.trunc(a.w * g.rw) + g.w, h = Math.trunc(a.h * g.rh) + g.h, x = Math.trunc(a.w * g.rx) + g.x, y = Math.trunc(a.h * g.ry) + g.y, ic;
        x -= Math.trunc(w * g.ax); y -= Math.trunc(h * g.ay);
        e.style.cssText = 'left:' + x * o + 'px;top:' + y * o + 'px;width:' + Math.max(0, w) * o + 'px;height:' + Math.max(0, h) * o + 'px';
        if (g.ustunde) { e.classList.add('ustunde'); e.dataset.kare = [a.x + x, a.y + y, w, h].join(); }
        if (g.tur === 'rect') e.style.background = argb(g.renk);
        else if (g.tur === 'gradient') e.style.background = 'linear-gradient(' + (g.yatay ? '90deg' : '180deg') + ',' + argb(g.renk) + ',' + argb(g.renk2) + ')';
        else if (g.tur === 'shadow') golge(e, x * o, y * o, w * o, h * o, g.yay * o, argb(g.renk), argb(g.renk2));
        else if (g.tur === 'text') { ic = yap('span'); self.yazi(ic, I.renkle(g.yazi), { renk: g.renk, golge: true }); yasla(ic, g.yx, g.yy); e.appendChild(ic); }
        else if (g.tur === 'icon') { ic = simge(g.simge, argb(g.renk)); yasla(ic, g.yx, g.yy); e.appendChild(ic); }
        else if (g.tur === 'image') self.resim(e, g);
        return e;
      }));
    },
    /** Resim, doku ölçüsüyle (tw, th) serilir: alan ondan büyükse döşenir, küçükse sol üst köşesi görünür. */
    resim: function (e, g) {
      var ad = String(g.resim).replace(/^mp\.tex:/, '').replace(/\.png$/, ''), var_ = ((this.tz.adim.ortam || {}).dokular || []).some(function (x) { return x.replace(/\.png$/, '') === ad; }), o = this.o;
      if (!var_) { e.classList.add('yok'); return; }      // bulunamayan resim oyunda da mor siyah kare çizer
      e.style.backgroundImage = 'url(' + boyali(ad, g.renk) + ')'; e.style.backgroundSize = g.tw * o + 'px ' + g.th * o + 'px'; e.style.opacity = (g.renk >>> 24) / 255;
    },

    // ---- Fare: ipucu, üstüne gelince görünen şekiller, sağ tık menüsü ----

    noktasi: function (o) { var r = this.k.getBoundingClientRect(); return [(o.clientX - r.left) / this.o, (o.clientY - r.top) / this.o]; },
    altinda: function (p, f) {
      var i = this.ist, l = i.liste, j, r, k;
      for (j = l.length - 1; j >= 0; j--) { if (!f(l[j].n) || !i.gorunurMu(l[j])) continue; r = i.ekranYeri(l[j]); k = r.kirp; if (p[0] >= r.x && p[1] >= r.y && p[0] < r.x + r.w && p[1] < r.y + r.h && p[0] >= k[0] && p[1] >= k[1] && p[0] < k[2] && p[1] < k[3]) return l[j]; }
      return null;
    },
    gez: function (o) {
      if (!this.ist || !this.ist.liste) return;
      var p = o ? this.noktasi(o) : [-1, -1], a = o && o.pointerType !== 'touch' ? this.altinda(p, function (n) { return !!n.ipGoz; }) : null;
      Array.prototype.forEach.call(this.ic.querySelectorAll('.ustunde'), function (e) { var k = e.dataset.kare.split(',').map(Number); e.classList.toggle('var', p[0] >= k[0] && p[1] >= k[1] && p[0] < k[0] + k[2] && p[1] < k[1] + k[3]); });
      this.ipucu(a);
    },
    ipucu: function (a) {
      if (!a) { this.ip.hidden = true; this.ipNo = null; return; }
      var r = this.ist.ekranYeri(a), o = this.o, w, h, x, y, G = this.k.clientWidth, Y = this.k.clientHeight;
      if (this.ipNo !== a.n.no + a.n.ipGoz) { this.ip.replaceChildren(this.a.renkli(a.n.ipGoz)); this.ipNo = a.n.no + a.n.ipGoz; }
      this.ip.hidden = false; this.ip.dataset.yon = SEBEP[a.n.ipYon] || 'alt';
      w = this.ip.offsetWidth; h = this.ip.offsetHeight;
      x = a.n.ipYon === 2 ? (r.x + r.w) * o + 6 : a.n.ipYon === 3 ? r.x * o - w - 6 : (r.x + r.w / 2) * o - w / 2; y = a.n.ipYon === 1 ? r.y * o - h - 6 : a.n.ipYon > 1 ? (r.y + r.h / 2) * o - h / 2 : (r.y + r.h) * o + 6;
      this.ip.style.left = Math.max(4, Math.min(x, G - w - 4)) + 'px'; this.ip.style.top = Math.max(4, Math.min(y, Y - h - 4)) + 'px';
    },
    menuKapat: function () { if (this.menu) this.menu.remove(); this.menu = null; },
    acilan: function (x, y, satirlar) {
      var m = this.menu = yap('div', 'ui-menu');
      m.append.apply(m, satirlar); this.k.appendChild(m);
      m.style.left = Math.max(2, Math.min(x, this.k.clientWidth - m.offsetWidth - 4)) + 'px'; m.style.top = Math.max(2, Math.min(y, this.k.clientHeight - m.offsetHeight - 4)) + 'px';
      if (m.firstChild) m.firstChild.focus();
    },
    menuAc: function (o) {
      var self = this, p = this.noktasi(o), a = this.altinda(p, function (n) { return n.menu && n.menu.length; });
      this.menuKapat();
      if (!a) return;
      this.acilan(p[0] * this.o, p[1] * this.o, a.n.menu.map(function (s, j) {
        var d = yap('button'); d.type = 'button'; d.dataset.p = 'ui-menu/' + j; d.append(simge(s.simge), document.createTextNode(self.duz(I.renkle(s.ad)))); if (s.renk > 0) d.style.setProperty('--z', rgb(s.renk));
        d.addEventListener('click', function () { self.menuKapat(); self.ist.menu(s.eylem); });
        return d;
      }));
    },
    /** Eşya gözü: oyuncu üstündekilerden birini seçer. Yalnız gösterilecekse script enabled(false) yazar. */
    esyaAc: function (n, k) {
      var self = this, r = k.getBoundingClientRect(), p = this.k.getBoundingClientRect(), S = this.a.simge, l = ((this.tz.oyun.d || {}).ben || {}).esyalar || [];
      this.menuKapat();
      this.acilan(r.left - p.left, r.bottom - p.top + 4, [null].concat(l.map(function (e, j) { return e && { e: e, j: j }; }).filter(Boolean)).map(function (s) {
        var d = yap('button'), i; d.type = 'button'; d.dataset.p = 'ui-esya/' + (s ? s.j : 'bos');
        if (s) { i = new Image(); i.src = S.simge(s.e.id); i.alt = ''; d.append(i, self.duz(s.e.ad || S.ad(s.e.id)) + (s.e.n > 1 ? ' x' + s.e.n : '')); } else d.append('Boş');
        d.addEventListener('click', function () { self.menuKapat(); self.ist.esyaSec(n, s ? { id: s.e.id, n: s.e.n, meta: 0, ad: s.e.ad } : null, s ? s.j : -1); self.ciz(); });
        return d;
      }));
    },

    tus: function (o) {
      var yazan = /^(INPUT|TEXTAREA)$/.test(o.target.tagName);
      if (o.key === 'Escape') {
        o.preventDefault(); o.stopPropagation();
        if (this.menu) this.menuKapat(); else if (yazan) { o.target.blur(); this.k.focus({ preventScroll: true }); } else if (this.ist && this.ist.kapanir) this.cik();
        return;
      }
      if (yazan || !this.ist || o.ctrlKey && /^Key[CV]$/.test(o.code)) return;
      if (this.ist.tus({ kod: I.TUS[o.code], ctrl: o.ctrlKey, shift: o.shiftKey, alt: o.altKey })) { o.preventDefault(); o.stopPropagation(); }
    },
    /** Sağ üstten gelen bildirimler: en çok dört tanesi birden görünür. */
    bildirimler: function (l) {
      var self = this;
      l.forEach(function (b) {
        if (self.bild[b.no]) return;
        var p = yap('p'), sag = self.sag; self.bild[b.no] = 1;
        p.append(self.a.renkli(I.renkle(b.yazi))); if (b.renk !== null) p.style.borderColor = dolu(b.renk);
        sag.appendChild(p); while (sag.children.length > 4) sag.firstChild.remove();
        setTimeout(function () { p.classList.add('git'); setTimeout(function () { p.remove(); }, 250); }, b.ms);
      });
    }
  };

  /** Yazıyı alanın içinde yaslar: 0 başa, 0.5 ortaya, 1 sona. */
  function yasla(e, x, y) { x = x || 0; y = y || 0; e.style.left = x * 100 + '%'; e.style.top = y * 100 + '%'; e.style.transform = 'translate(' + -x * 100 + '%,' + -y * 100 + '%)'; }

  window.BootUI = { simge: simge, yasla: yasla };
  (window.BootEk = window.BootEk || []).push({
    kur: function (tz) { if (!tz.pencere) tz.pencere = new Pencere(tz); tz.pencere.guncelle(null); },
    anlik: function (tz, d) { if (tz.pencere) tz.pencere.guncelle(d.arayuz); },
    /** kontrol: ["paket"], ortam.paketler: [[düğme yazısı, veri, basılan id, oyuncu adı, pencereyi açan sohbet yazısı]]
        ["pencereTus", 28, "Enter'a bas"]: pencere açıkken klavye tuşu (Mappet'in tuş numarası), klavyesi olmayan telefon için */
    dugme: function (tz, ad, k) {
      if (ad[0] === 'pencereTus') {
        var t = tz.arac.dugme('tz-tetik', ad[2], function () { if (tz.pencere.ist) { tz.pencere.ist.tus({ kod: ad[1] }); tz.pencere.ciz(); } });
        t.dataset.p = 'pencereTus/' + ad[1]; k.appendChild(t); return true;
      }
      if (ad !== 'paket') return;
      (tz.adim.ortam.paketler || []).forEach(function (y, i) {
        var b = tz.arac.dugme('tz-tetik', y[0], function () { tz.yolla({ t: 'ek', ad: 'pencere', veri: y[1], son: y[2], kim: y[3], mesaj: y[4] }, true); });
        b.dataset.p = 'paket/' + i; k.appendChild(b);
      });
      return true;
    }
  });
})();
