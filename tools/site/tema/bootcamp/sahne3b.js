/* Mappet Bootcamp: taklit oyunun birinci şahıs ekranı.

   dunya3b.js yalnız resim çizer; burası onu oyuna çevirir: bakma, yürüme, vurma, kamera,
   parçacıklar, isim etiketleri. Oyunun kuralları yine taklit.js'tedir (Web Worker içinde).
   BootSahne ile aynı yüzü taşır (guncelle, olay, sifirla, sac, uyan); 3B yoksa yerine o geçer. */
(function () {
  'use strict';

  var S = window.BootSimge, SURUM = '', yukleniyor = null, CIZICI = null, YAKIN = matchMedia('(pointer: coarse)').matches;
  /** Çizici modülünü bir kez yükler. */
  function modul(kok, surum) { SURUM = surum; return yukleniyor || (yukleniyor = import(new URL('tema/bootcamp/dunya3b.js' + surum, kok).href).then(function (m) { return CIZICI = m; })); }

  function yap(e, s, y) { var n = document.createElement(e); if (s) n.className = s; if (y !== undefined) n.textContent = y; return n; }
  function aciFark(a, b) { return ((a - b + 540) % 360 + 360) % 360 - 180; }
  function sinir(a, b, c) { return Math.max(b, Math.min(c, a)); }

  /** secenek: { kok, surum, yolla(mesaj), kullan(), sohbet(), olmadi(), sabit } */
  function Sahne3b(tuval, secenek) {
    var self = this;
    this.t = tuval; this.s = secenek; this.kutu = tuval.parentNode;
    this.az = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.d = null; this.yer = {}; this.kumeler = []; this.balon = {};
    this.yon = 0; this.egim = 0; this.donus = null; this.oy = 1; this.sallandi = -1e9; this.sarsinti = 0; this.yat = 0;
    this.uzak = 0; this.tus = {}; this.cubuk = { x: 0, y: 0 }; this.aktif = false; this.sonBakis = -1e9; this.ilgi = [];
    this.kare = 0; this.gorunur = true; this.sonKare = 0; this.ort = 16; this.eldeki = undefined; this.degisti = -1e9;
    this.yazi = yap('canvas', 'oy-yazi'); this.yazi.setAttribute('aria-hidden', 'true'); tuval.after(this.yazi); this.c = this.yazi.getContext('2d');
    this.nisan = yap('i', 'oy-nisan'); this.yazi.after(this.nisan);
    this.boyutla();
    if ('ResizeObserver' in window) new ResizeObserver(function () {
      self.boyutla();
      // Tuvalin boyu değişince resmi silinir: aynı karede yeniden çiz, siyah görünmesin.
      if (self.o && self.d && !self.bitti && !document.hidden) { self.degisti = performance.now(); self.don(); } else self.uyan();
    }).observe(this.kutu);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (g) { self.gorunur = g[g.length - 1].isIntersecting; if (!self.gorunur) self.birak(); self.uyan(); }).observe(this.kutu);
    document.addEventListener('visibilitychange', function () { if (document.hidden) self.birak(); else self.uyan(); });
    if (!secenek.seyir) this.kumanda();
    tuval.addEventListener('webglcontextlost', function (o) { o.preventDefault(); self.bitti = true; self.birak(); secenek.olmadi(); });
    modul(secenek.kok, secenek.surum).then(function (m) {
      self.o = new m.Dunya3b(tuval, { piksel: S.piksel }); self.bilgi = m.blokBilgisi; self.kutu.classList.add('uc-b'); self.uyan();
    }).catch(function () { self.bitti = true; secenek.olmadi(); });
  }

  Sahne3b.prototype = {
    boyutla: function () {
      var k = this.kutu.getBoundingClientRect();
      if (!k.width || !k.height) return;
      this.w = k.width; this.h = k.height; this.sinirla();
    },
    /** Çözünürlük: hızlı cihazda ekranınki, yavaşta düşer. */
    sinirla: function () {
      var o = Math.min(YAKIN ? 1.5 : 1.75, window.devicePixelRatio || 1) * this.oy, w = Math.round(this.w * o), h = Math.round(this.h * o), y = Math.min(2, window.devicePixelRatio || 1);
      if (this.t.width !== w || this.t.height !== h) { this.t.width = w; this.t.height = h; }
      if (this.yazi.width !== Math.round(this.w * y) || this.yazi.height !== Math.round(this.h * y)) { this.yazi.width = Math.round(this.w * y); this.yazi.height = Math.round(this.h * y); }
      this.yo = y;
    },
    sifirla: function () { this.d = null; this.yer = {}; this.balon = {}; this.kumeler = []; this.ilk = true; this.donus = null; this.sarsinti = 0; this.eldeki = undefined; },

    guncelle: function (d) {
      var self = this, simdi = performance.now(), onceki = this.d;
      this.d = d;
      if (!onceki) this.ilk = true;
      if (this.ilk) {
        this.ilk = false; this.yon = d.ben.yaw; this.egim = d.ben.pitch || 0; this.gonderilen = [this.yon, this.egim];
        // Bakılacak bir şey varsa ona dön: arkanda duran biri ilk karede görünsün.
        var l = d.varliklar.filter(function (v) { return !v.cansiz; }).slice(0, 6);
        if (!d.yon && !d.ben.yaw && !d.ben.pitch && l.length && !this.s.seyir) this.bakYone(l.reduce(function (t, v) { return t + v.x / l.length; }, 0), 65, l.reduce(function (t, v) { return t + v.z / l.length; }, 0), true);
      } else if (this.gonderilen && (Math.abs(aciFark(d.ben.yaw, this.gonderilen[0])) > 0.6 || Math.abs((d.ben.pitch || 0) - this.gonderilen[1]) > 0.6)) {
        // Yönü script ya da ayar kutusu değiştirdi
        this.donus = { y0: this.yon, e0: this.egim, y1: this.yon + aciFark(d.ben.yaw, this.yon), e1: d.ben.pitch || 0, t: simdi, sure: 180 };
        this.gonderilen = [d.ben.yaw, d.ben.pitch || 0];
      }
      this.varliklar().forEach(function (v) {
        var y = self.yer[v.uuid];
        if (!y || Math.hypot(y.x1 - v.x, y.z1 - v.z) > 3 || Math.abs(y.y1 - v.y) > 5) {
          if (y) self.sac('portal', y.x1, y.y1 + 1, y.z1, 30, 0.4, 0.8, 0.4);
          else if (onceki && v !== d.ben && !v.cansiz) self.dikkat(v.x, v.y + 1, v.z);
          self.yer[v.uuid] = { x0: v.x, y0: v.y, z0: v.z, x1: v.x, y1: v.y, z1: v.z, t: simdi, adim: 0, guc: 0, yon: v.yaw || 180, kizar: 0 };
          return;
        }
        if (y.x1 !== v.x || y.y1 !== v.y || y.z1 !== v.z) { var k = self.nerede(y, simdi); y.x0 = k[0]; y.y0 = k[1]; y.z0 = k[2]; y.x1 = v.x; y.y1 = v.y; y.z1 = v.z; y.sure = sinir(simdi - y.t, 45, 110); y.t = simdi; }
      });
      var e = d.ben.esyalar && d.ben.esyalar[d.ben.secili], el = e ? e.id : null;
      if (el !== this.eldeki) { if (this.eldeki !== undefined) { this.oncekiEl = this.eldeki; this.degisti = simdi; } this.eldeki = el; }
      this.uyan();
    },
    varliklar: function () { return (this.d.cevrimici ? [this.d.ben] : []).concat(this.d.varliklar); },
    nerede: function (y, t) { var a = sinir((t - y.t) / (y.sure || 50), 0, 1); return [y.x0 + (y.x1 - y.x0) * a, y.y0 + (y.y1 - y.y0) * a, y.z0 + (y.z1 - y.z0) * a]; },

    olay: function (e) {
      var y, ben = this.d && this.d.ben.uuid, t = performance.now();
      if (e.t === 'parcacik') { this.sac(e.ad, e.x, e.y, e.z, Math.max(1, e.n), e.dx || 0, e.dy || 0, e.dz || 0, e.hiz); this.dikkat(e.x, e.y, e.z); }
      else if (e.t === 'patlama') {
        this.sac('largeexplode', e.x, e.y + 0.5, e.z, 14, e.guc / 2.5, e.guc / 3, e.guc / 2.5, 0.02); this.sac('flame', e.x, e.y + 0.5, e.z, 50, e.guc / 3, e.guc / 3, e.guc / 3, 0.25);
        this.sac('cloud', e.x, e.y + 0.5, e.z, 60, e.guc / 2.5, e.guc / 2.5, e.guc / 2.5, 0.2); this.sarsinti = this.az ? 0 : t; this.dikkat(e.x, e.y, e.z);
      } else if (e.t === 'hasar') {
        y = this.yer[e.kim];
        if (y) { y.kizar = t; if (e.kim === ben) { this.yat = this.az ? 0 : t; this.kutu.classList.remove('vuruldu'); void this.kutu.offsetWidth; this.kutu.classList.add('vuruldu'); } else this.sac('crit', y.x1, y.y1 + 1.2, y.z1, 9, 0.3, 0.3, 0.3, 0.15); }
      } else if (e.t === 'blok') {
        if (e.id === 'air') { var k = this.o && this.d ? this.o.blok(this.d.bloklar, e.x, e.y, e.z) : null; if (k) this.sac('kirik:' + k, e.x + 0.5, e.y + 0.5, e.z + 0.5, 22, 0.35, 0.35, 0.35, 0.05); } else this.sac('cloud', e.x + 0.5, e.y + 0.6, e.z + 0.5, 4, 0.4, 0.3, 0.4);
        this.dikkat(e.x + 0.5, e.y + 0.5, e.z + 0.5);
      } else if (e.t === 'iksir') { y = this.yer[e.kim]; if (y) this.sac('spell', y.x1, y.y1 + 1, y.z1, 18, 0.5, 0.8, 0.5); }
      else if (e.t === 'kol') { y = this.yer[e.kim]; if (y && e.kim !== ben) y.kol = t; }
      else if (e.t === 'sohbet' && this.d && e.kim !== ben) this.balon[e.kim] = { yazi: e.yazi, son: t + 4000 };
      else return;
      this.uyan();
    },
    sac: function (ad, x, y, z, n, dx, dy, dz, hiz) {
      this.tohum = (this.tohum || 1) + 1;
      if (this.kumeler.length > 240) this.kumeler.shift();
      this.kumeler.push({ ad: ad, x: x, y: y, z: z, n: Math.min(n, this.az ? 12 : 90), dx: dx, dy: dy, dz: dz, hiz: hiz || 0, tohum: this.tohum, t: performance.now() });
    },

    // ---- Bakış ----

    /** Görüşün dışında bir şey oldu: elin boştaysa kamera oraya döner. */
    dikkat: function (x, y, z) { if (this.d && !this.d.yon) this.ilgi.push([x, y, z]); },
    ilgilen: function (t) {
      var l = this.ilgi; this.ilgi = [];
      if (!l.length || this.s.seyir || this.donus || t - this.sonBakis < 2500 || this.uzak) return;
      var b = this.d.ben, o = [0, 0, 0]; l.forEach(function (p) { for (var i = 0; i < 3; i++) o[i] += p[i] / l.length; });
      if (Math.hypot(o[0] - b.x, o[2] - b.z) < 1.2) return;
      this.bakYone(o[0], o[1], o[2]);
    },
    bakYone: function (x, y, z, hemen) {
      var b = this.d.ben, dx = x - b.x, dz = z - b.z, yon = Math.atan2(-dx, dz) * 180 / Math.PI, egim = sinir(-Math.atan2(y - b.y - 1.62, Math.hypot(dx, dz)) * 180 / Math.PI, -40, 38), f = aciFark(yon, this.yon);
      // Arkadan görüşte tam ona dönülmez: kişi oyuncunun arkasında kalırdı.
      if (hemen) { this.yon += this.uzak === 1 ? f - sinir(f, -40, 40) : f; this.bildir(true); return; }
      var kenar = Math.min(18, 14 * this.w / this.h);
      if (Math.abs(f) < kenar && Math.abs(egim - this.egim) < 26) return;
      this.donus = { y0: this.yon, e0: this.egim, y1: this.yon + f, e1: Math.abs(egim - this.egim) < 26 ? this.egim : egim, t: performance.now(), sure: this.az ? 1 : 420, haber: true };
    },
    cevir: function (dx, dy) {
      this.donus = null; this.sonBakis = performance.now();
      this.yon += dx; this.egim = sinir(this.egim + dy, -90, 90);
      this.bildir(); this.uyan();
    },
    /** Bakılan yönü oyuna bildirir: scriptteki getLook ekrandakiyle aynı olsun. */
    bildir: function (hemen) {
      var t = performance.now(), y = Math.round(aciFark(this.yon, 0) * 10) / 10, e = Math.round(this.egim * 10) / 10, self = this;
      if (!hemen && t - (this.sonBildirim || 0) < 60) { clearTimeout(this.bz); this.bz = setTimeout(function () { self.bildir(true); }, 70); return; }
      this.sonBildirim = t; this.gonderilen = [y, e];
      if (this.d) { this.d.ben.yaw = y; this.d.ben.pitch = e; }
      this.s.yolla({ t: 'bak', yaw: y, pitch: e });
    },

    /** Canlı ders kamerası: f(ms) -> { x, y, z, yon, egim, uzak }. Vermediği alan oyuncununkidir. null: yumuşakça oyuncuya döner. */
    yonet: function (f) {
      var t = performance.now();
      if (!f && this.yonetici) { this.birakma = { k: this.sonKam, t: t }; this.uzak = 0; this.bildir(true); }
      this.yonetici = f || null; this.yonetimBasi = t; this.donus = null; this.uyan();
    },
    /** Varlığın (uuid, ad ya da tür) ekrandaki yeri; görünmüyorsa null. */
    varlikYeri: function (ad) {
      if (!this.o || !this.d) return null;
      var v = this.varliklar().filter(function (v) { return v.uuid === ad || v.ad === ad || v.isim === ad; })[0] || this.varliklar().filter(function (v) { return v.tur === ad; })[0], y = v && this.yer[v.uuid];
      if (!y) return null;
      var a = this.o.ekran(y.x1, y.y1 + 1.9, y.z1), b = this.o.ekran(y.x1, y.y1, y.z1), r = this.kutu.getBoundingClientRect();
      if (!a || !b) return null;
      var h = Math.max(12, (b.y - a.y) * r.height), g = h * 0.5, x = r.left + (a.x + b.x) / 2 * r.width;
      return x < r.left || x > r.right ? null : new DOMRect(x - g / 2, r.top + a.y * r.height, g, h);
    },

    // ---- Kumanda: klavye, fare, dokunma ----

    kumanda: function () {
      var self = this, k = this.kutu, t = this.t;
      t.tabIndex = 0; t.removeAttribute('aria-hidden'); t.setAttribute('role', 'application');
      t.setAttribute('aria-label', 'Oyun ekranı. Yürümek için W A S D, bakmak için ok tuşları, zıplamak için boşluk, çıkmak için Esc.');
      var ipucu = this.ipucu = yap('button', 'oy-gir', YAKIN ? 'Dokun ve gez' : 'Tıkla ve gez'); ipucu.type = 'button'; ipucu.tabIndex = -1;
      var gorus = yap('button', 'oy-gorus', 'Görüş'); gorus.type = 'button'; gorus.title = 'Kendini arkadan, sonra önden gör (V)'; gorus.setAttribute('aria-pressed', 'false');
      gorus.addEventListener('click', function () { self.gorusDegis(); gorus.blur(); });
      this.gorusTusu = gorus;
      var buyut = yap('button', 'oy-buyut', 'Büyüt'); buyut.type = 'button';
      if (document.fullscreenEnabled) {
        buyut.addEventListener('click', function () { if (document.fullscreenElement) document.exitFullscreen(); else k.requestFullscreen().then(function () { self.gir(true); }).catch(function () { }); buyut.blur(); });
        document.addEventListener('fullscreenchange', function () { buyut.textContent = document.fullscreenElement === k ? 'Küçült' : 'Büyüt'; });
        k.append(buyut);
      }
      var kol = this.kol = yap('div', 'oy-kol'), ic = yap('i'), zip = yap('button', 'oy-zipla', '▲'), cik = yap('button', 'oy-cik', 'Bitir'); kol.appendChild(ic); zip.type = cik.type = 'button'; zip.setAttribute('aria-label', 'Zıpla');
      k.append(ipucu, gorus, kol, zip, cik);
      ipucu.addEventListener('click', function () { self.gir(true); });
      cik.addEventListener('click', function () { self.birak(); });

      document.addEventListener('pointerlockchange', function () { self.kilit = document.pointerLockElement === t; self.kilitAni = performance.now(); if (!self.kilit && self.aktif && !self.surukle) self.birak(); });
      var KOD = { KeyW: 'w', ArrowUp: 'w', KeyS: 's', ArrowDown: 's', KeyA: 'a', KeyD: 'd', Space: 'zip', ShiftLeft: 'egil', ShiftRight: 'egil', ArrowLeft: 'sol', ArrowRight: 'sag' };
      t.addEventListener('keydown', function (o) {
        if (o.altKey || o.ctrlKey || o.metaKey) return;
        if (o.code === 'Escape') { self.birak(); return; }
        if (o.code === 'KeyV') { self.gorusDegis(); return; }
        if (o.code === 'KeyT' || o.code === 'Enter') { if (self.s.sohbet && self.s.sohbet()) { o.preventDefault(); self.birak(); } return; }
        if (/^Digit[1-9]$/.test(o.code)) { self.sec(+o.code[5] - 1); return; }
        var a = KOD[o.code]; if (!a) return;
        o.preventDefault();
        if (a === 'w' && !o.repeat) { var z = performance.now(); if (z - (self.sonW || 0) < 280) self.kos = true; self.sonW = z; }
        self.tus[a] = 1; self.girdi(); self.basladi();
      });
      t.addEventListener('keyup', function (o) { var a = KOD[o.code]; if (!a) return; delete self.tus[a]; if (a === 'w') self.kos = false; self.girdi(); });
      t.addEventListener('blur', function () { self.tus = {}; self.kos = false; self.girdi(); });
      t.addEventListener('contextmenu', function (o) { o.preventDefault(); });
      t.addEventListener('wheel', function (o) { if (!self.kilit) return; o.preventDefault(); self.sec((self.d.ben.secili + (o.deltaY > 0 ? 1 : 8)) % 9); }, { passive: false });

      // Fare: ilk tık oyuna girer; imleç kilitlenemezse sürükleyerek bakılır.
      t.addEventListener('pointerdown', function (o) {
        if (o.pointerType !== 'mouse') return;
        if (self.kilit) { self.dugme(o.button); return; }
        self.surukle = { x: o.clientX, y: o.clientY, yol: 0 }; t.setPointerCapture(o.pointerId);
      });
      t.addEventListener('pointermove', function (o) {
        if (o.pointerType !== 'mouse') return;
        if (self.kilit) {
          // İmleç kilitlenirken tarayıcı bazen tek seferlik kocaman bir hareket yollar; onu sayma.
          if (Math.abs(o.movementX) < 250 && Math.abs(o.movementY) < 250 && performance.now() - self.kilitAni > 80) self.cevir(o.movementX * 0.14, o.movementY * 0.14);
          return;
        }
        if (!self.surukle) return;
        var dx = o.clientX - self.surukle.x, dy = o.clientY - self.surukle.y; self.surukle.x = o.clientX; self.surukle.y = o.clientY; self.surukle.yol += Math.abs(dx) + Math.abs(dy);
        self.cevir(dx * 0.28, dy * 0.28); self.basladi();
      });
      t.addEventListener('pointerup', function (o) {
        if (o.pointerType !== 'mouse' || !self.surukle) return;
        var kisa = self.surukle.yol < 5; self.surukle = null;
        if (kisa) { if (self.aktif && !t.requestPointerLock) self.dugme(o.button); else self.gir(true); }
      });

      // Dokunma: önce "Dokun ve gez". Solda beliren kol yürütür, geri kalanı sürükleyince bakar, kısa dokunuş kullanır.
      var p = {};
      function bas(o) {
        if (o.pointerType === 'mouse' || !self.aktif) return;
        o.preventDefault(); t.setPointerCapture(o.pointerId);
        var r = k.getBoundingClientRect(), x = o.clientX - r.left, y = o.clientY - r.top;
        if (x < r.width * 0.4 && !p.kol) { p.kol = { id: o.pointerId, x: x, y: y }; kol.style.left = x + 'px'; kol.style.top = y + 'px'; kol.classList.add('var'); } else p.bak = { id: o.pointerId, x: o.clientX, y: o.clientY, yol: 0, t: performance.now() };
      }
      function oynat(o) {
        if (o.pointerType === 'mouse') return;
        if (p.kol && p.kol.id === o.pointerId) {
          var r = k.getBoundingClientRect(), x = (o.clientX - r.left - p.kol.x) / 42, y = (o.clientY - r.top - p.kol.y) / 42, u = Math.max(1, Math.hypot(x, y)); self.cubuk = { x: x / u, y: y / u };
          ic.style.transform = 'translate(' + self.cubuk.x * 26 + 'px,' + self.cubuk.y * 26 + 'px)'; self.girdi();
        } else if (p.bak && p.bak.id === o.pointerId) { var a = o.clientX - p.bak.x, b = o.clientY - p.bak.y; p.bak.x = o.clientX; p.bak.y = o.clientY; p.bak.yol += Math.abs(a) + Math.abs(b); if (p.bak.yol > 6) self.cevir(a * 0.42, b * 0.42); }
      }
      function kaldir(o) {
        if (p.kol && p.kol.id === o.pointerId) { p.kol = null; self.cubuk = { x: 0, y: 0 }; ic.style.transform = ''; kol.classList.remove('var'); self.girdi(); }
        else if (p.bak && p.bak.id === o.pointerId) { if (p.bak.yol < 8 && performance.now() - p.bak.t < 300) self.dugme(self.nisanli && self.nisanli.varlik && !self.npcMi(self.nisanli.varlik) ? 0 : 2); p.bak = null; }
      }
      t.addEventListener('pointerdown', bas); t.addEventListener('pointermove', oynat); t.addEventListener('pointerup', kaldir); t.addEventListener('pointercancel', kaldir);
      zip.addEventListener('pointerdown', function (o) { o.preventDefault(); self.tus.zip = 1; self.girdi(); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (a) { zip.addEventListener(a, function () { delete self.tus.zip; self.girdi(); }); });
      document.addEventListener('pointerdown', function (o) { if (self.aktif && !k.contains(o.target)) self.birak(); });
    },
    basladi: function () { if (!this.aktif) { this.aktif = true; this.kutu.classList.add('oynuyor'); this.uyan(); if (this.s.gezi) this.s.gezi(true); } },
    gir: function (kilitle) {
      this.t.focus({ preventScroll: true }); this.basladi(); this.sonBakis = performance.now();
      if (kilitle && !YAKIN && this.t.requestPointerLock) { try { var s = this.t.requestPointerLock(); if (s && s.catch) s.catch(function () { }); } catch (e) { } }
    },
    birak: function () {
      if (this.kilit && document.exitPointerLock) document.exitPointerLock();
      this.kilit = false; this.tus = {}; this.kos = false; this.cubuk = { x: 0, y: 0 }; this.surukle = null;
      if (this.aktif) { this.aktif = false; this.kutu.classList.remove('oynuyor'); this.girdi(); if (this.s.gezi) this.s.gezi(false); if (document.activeElement === this.t) this.t.blur(); }
    },
    girdi: function () {
      var t = this.tus, y = this.kutu.classList.contains('ui-acik'), g = y ? { ileri: 0, yan: 0 } : { ileri: (t.w ? 1 : 0) - (t.s ? 1 : 0) - this.cubuk.y, yan: (t.a ? 1 : 0) - (t.d ? 1 : 0) - this.cubuk.x, zipla: !!t.zip, egil: !!t.egil, kos: !!this.kos || Math.hypot(this.cubuk.x, this.cubuk.y) > 0.97 && this.cubuk.y < -0.8, tirman: YAKIN };
      var s = JSON.stringify(g); if (s === this.sonGirdi) return;
      this.sonGirdi = s; this.s.yolla({ t: 'yuru', g: g }); this.uyan();
    },
    sec: function (i) { if (this.d) { this.d.ben.secili = i; this.s.yolla({ t: 'ayar', ad: 'secili', deger: i }); } },
    gorusDegis: function (n) { this.uzak = n === undefined ? ((this.uzak || 0) + 1) % 3 : n; if (this.gorusTusu) this.gorusTusu.setAttribute('aria-pressed', !!this.uzak); this.uyan(); },
    salla: function () { this.sallandi = performance.now(); this.uyan(); },
    /** Sol tuş (0): vur ya da kır. Sağ tuş (2): eşyayı kullan ya da blok koy. */
    npcMi: function (uuid) { return this.d.varliklar.some(function (v) { return v.uuid === uuid && v.npc !== undefined; }); },
    dugme: function (b) {
      this.salla();
      var n = this.nisanli;
      if (this.s.tikla && this.s.tikla(b, n)) return;
      if (b === 0) { if (n && n.varlik) this.s.yolla({ t: 'vur', uuid: n.varlik }, true); else if (n) this.s.yolla({ t: 'kir', x: n.x, y: n.y, z: n.z }); }
      else if (b === 2 && !(this.s.kullan && this.s.kullan()) && n && !n.varlik && this.eldeki && this.bilgi) this.s.yolla({ t: 'koy', id: 'minecraft:' + this.eldeki, x: n.x + n.yuz[0], y: n.y + n.yuz[1], z: n.z + n.yuz[2] });
    },
    /** Nişangâhın gösterdiği varlık ya da blok (4,5 blok içinde). */
    hedefBul: function (k, d) {
      var x = Math.floor(k[0]), y = Math.floor(k[1]), z = Math.floor(k[2]), a = [k[0], k[1], k[2]], c = [x, y, z], ad = [0, 1, 2].map(function (i) { return d[i] > 0 ? 1 : -1; }),
        t = [0, 1, 2].map(function (i) { return d[i] ? ((d[i] > 0 ? c[i] + 1 : c[i]) - a[i]) / d[i] : 1e9; }), u = 0, yuz = null, blok = null, self = this, en = 4.5, sonuc = null;
      for (var n = 0; n < 24 && u <= 4.5; n++) {
        var id = this.o.blok(this.d.bloklar, c[0], c[1], c[2]);
        if (id && yuz && !/water|lava|fire/.test(id)) { blok = { x: c[0], y: c[1], z: c[2], id: id, yuz: yuz }; en = u; break; }
        var i = t[0] < t[1] ? (t[0] < t[2] ? 0 : 2) : t[1] < t[2] ? 1 : 2;
        u = t[i]; c[i] += ad[i]; t[i] += Math.abs(1 / d[i]); yuz = [0, 0, 0]; yuz[i] = -ad[i];
      }
      this.d.varliklar.forEach(function (v) {
        if (v.cansiz || v.tur === 'item' || v.tur === 'lightning_bolt') return;
        var y = self.yer[v.uuid]; if (!y) return;
        var r = 0.45, b0 = [y.x1 - r, y.y1, y.z1 - r], b1 = [y.x1 + r, y.y1 + (v.tur === 'player' || v.npc !== undefined && !(v.gorunus && /wolf|chicken|cow|pig|sheep/.test(v.gorunus.tur)) || /zombie|skeleton|villager|creeper/.test(v.tur) ? 1.9 : 1.2), y.z1 + r], t0 = 0, t1 = en;
        for (var i = 0; i < 3; i++) { var p = (b0[i] - a[i]) / (d[i] || 1e-9), q = (b1[i] - a[i]) / (d[i] || 1e-9); t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q)); }
        if (t0 < t1) { en = t0; sonuc = { varlik: v.uuid }; }
      });
      return sonuc || blok;
    },

    // ---- Kare ----

    uyan: function () { var self = this; if (this.kare || !this.o || !this.d || this.bitti || !this.gorunur || document.hidden) return; this.kare = requestAnimationFrame(function (t) { self.kare = 0; self.don(t); }); },
    don: function () {
      var t = performance.now(), self = this, ara = t - this.sonKare, d = this.d;
      if (!this.w || !d) return;
      // Hiçbir şey kıpırdamıyorsa bulutlar için saniyede 12 kare yeter.
      var hizli = this.aktif || this.donus || this.surukle || this.kumeler.length || this.sarsinti || this.yat || t - this.sallandi < 400 || t - this.degisti < 300 || d.yagmur || this.hareketli || this.s.seyir || this.yonetici || this.birakma;
      if (!hizli && ara < (this.az ? 1e9 : 80)) { if (!this.az) { clearTimeout(this.uyku); this.uyku = setTimeout(function () { self.uyan(); }, 80 - ara); if (this.cizildi === d) return; } else if (this.cizildi === d) return; }
      if (hizli && ara < 250) {
        this.ort += (ara - this.ort) * 0.08;
        if (t - (this.sonAyar || 0) > 1200) { if (this.ort > 30 && this.oy > 0.42) { this.oy *= 0.8; this.sinirla(); this.sonAyar = t; } else if (this.ort < 18 && this.oy < 1) { this.oy = Math.min(1, this.oy * 1.12); this.sinirla(); this.sonAyar = t + 2500; } }
      }
      this.sonKare = t; this.cizildi = d;
      this.ciz(t, Math.min(ara, 100)); this.uyan();
    },
    ciz: function (t, ara) {
      var d = this.d, self = this, b = d.ben, by = this.yer[b.uuid] || { x0: b.x, y0: b.y, z0: b.z, x1: b.x, y1: b.y, z1: b.z, t: 0, adim: 0, guc: 0 };
      var g = this.yonetici ? this.yonetici(t - this.yonetimBasi) || {} : null;
      if (g) { this.ilgi = []; if (g.yon !== undefined) { this.yon = g.yon; this.donus = null; } if (g.egim !== undefined) this.egim = g.egim; if (g.uzak !== undefined) this.uzak = g.uzak ? 1 : 0; }
      if (this.ilgi.length) this.ilgilen(t);
      if (this.donus) { var q = this.donus, a = sinir((t - q.t) / q.sure, 0, 1), y = a * a * (3 - 2 * a); this.yon = q.y0 + (q.y1 - q.y0) * y; this.egim = q.e0 + (q.e1 - q.e0) * y; if (a >= 1) { this.donus = null; if (q.haber) this.bildir(true); } }
      if (this.tus.sol || this.tus.sag) this.cevir(((this.tus.sag ? 1 : 0) - (this.tus.sol ? 1 : 0)) * ara * 0.13, 0);
      this.hareketli = false;
      var l = [];
      this.varliklar().forEach(function (v) {
        var y = self.yer[v.uuid], k = self.nerede(y, t), ben = v === b, hiz = Math.hypot(k[0] - (y.sx === undefined ? k[0] : y.sx), k[2] - (y.sz === undefined ? k[2] : y.sz)) / Math.max(ara, 1) * 1000, yerde = Math.abs(k[1] - (y.sy === undefined ? k[1] : y.sy)) < 0.02;
        y.guc += (sinir(hiz / 4.3, 0, 1) * (yerde ? 1 : 0.4) - y.guc) * 0.2; y.adim += hiz * ara / 1000 * 1.9;
        if (t - y.t < 140 || y.guc > 0.02) self.hareketli = true;
        var kiz = y.kizar ? Math.max(0, 1 - (t - y.kizar) / 420) : 0; if (kiz) self.hareketli = true;
        if (ben) { y.yon = self.yon; }
        else {
          // Yönünü script vermediyse sana, yürüyorsa gittiği yere bakar.
          var dx = self.kx - k[0], dz = self.kz - k[2], hedef = v.yaw || v.npc !== undefined ? v.yaw : hiz > 0.4 ? Math.atan2(-(k[0] - y.sx), k[2] - y.sz) * 180 / Math.PI : Math.hypot(dx, dz) < 14 ? Math.atan2(-dx, dz) * 180 / Math.PI : y.yon, f = aciFark(hedef, y.yon);
          if (Math.abs(f) > 0.5) { y.yon += f * (v.yaw || v.npc !== undefined ? 0.4 : 0.1); if (Math.abs(f) > 3) self.hareketli = true; }
        }
        y.sx = k[0]; y.sy = k[1]; y.sz = k[2];
        if (v.yan && t - (y.alev || 0) > 90) { y.alev = t; self.sac('flame', k[0], k[1] + 0.8, k[2], 4, 0.3, 0.7, 0.3); }
        if (ben && (!self.uzak || self.s.seyir)) return;
        var gr = v.gorunus || {};
        l.push({ tur: gr.tur || v.tur, renk: gr.renk, kolYukari: gr.kol, boy: gr.olcek, ad: v.ad, x: k[0], y: k[1], z: k[2], yon: y.yon, egim: ben ? self.egim : 0, adim: y.adim, adimGuc: y.guc, kizar: kiz, egil: v.egil, gorunmez: v.gorunmez, ben: ben, el: ben ? self.eldeki : v.elde, salla: ben ? self.vurus(t) : y.kol && t - y.kol < 300 ? (self.hareketli = true, (t - y.kol) / 300) : 0, v: v });
      });
      var kon = this.nerede(by, t), goz = b.egil ? 1.54 : 1.62; this.gozY = this.gozY === undefined ? goz : this.gozY + (goz - this.gozY) * 0.35;
      var yr = this.yon * Math.PI / 180, er = this.egim * Math.PI / 180, bak = [-Math.sin(yr) * Math.cos(er), -Math.sin(er), Math.cos(yr) * Math.cos(er)], K = [kon[0], kon[1] + this.gozY, kon[2]];
      if (g) K = [g.x === undefined ? K[0] : g.x, g.y === undefined ? K[1] : g.y, g.z === undefined ? K[2] : g.z];
      else if (this.birakma) { var ba = sinir((t - this.birakma.t) / 450, 0, 1), bk = this.birakma.k; ba = ba * ba * (3 - 2 * ba); if (ba >= 1 || !bk) this.birakma = null; else K = K.map(function (n, i) { return bk[i] + (n - bk[i]) * ba; }); }
      this.sonKam = K;
      var kam = { x: K[0], y: K[1], z: K[2], yon: this.yon, egim: this.egim, fov: this.w / this.h < 0.9 ? 80 : 70, adim: by.adim, adimGuc: this.az ? 0 : by.guc, kaydir: this.s.kaydir && this.s.kaydir() };
      if (this.s.seyir) { kam = this.s.seyir(t); this.kx = kam.x; this.kz = kam.z; }
      if (this.uzak && !this.s.seyir) {
        if (this.uzak === 2) { bak = bak.map(function (n) { return -n; }); kam.yon += 180; kam.egim = -kam.egim; }      // oyundaki F5'in ikinci hali: önden
        kam.egim = Math.min(90, kam.egim + 8);      // ayaklar hızlı çubuğun arkasında kalmasın
        var u = 0; while (u < 4 && !((this.o.blok(d.bloklar, Math.floor(K[0] - bak[0] * (u + 0.35)), Math.floor(K[1] - bak[1] * (u + 0.35)), Math.floor(K[2] - bak[2] * (u + 0.35)))))) u += 0.1;
        kam.x -= bak[0] * u; kam.y -= bak[1] * u; kam.z -= bak[2] * u; kam.adimGuc = 0;
      }
      if (!this.s.seyir) { this.kx = kam.x; this.kz = kam.z; }
      if (this.yat) { var ya = (t - this.yat) / 380; if (ya >= 1) this.yat = 0; else kam.yat = Math.sin(ya * Math.PI) * 7 * (1 - ya); }
      if (this.sarsinti) { var sa = (t - this.sarsinti) / 700; if (sa >= 1) this.sarsinti = 0; else { kam.y += Math.sin(t * 0.09) * 0.12 * (1 - sa); kam.yat = (kam.yat || 0) + Math.sin(t * 0.07) * 2.2 * (1 - sa); } }
      this.nisanli = this.aktif && !this.uzak ? this.hedefBul(K, bak) : null;
      this.nisan.classList.toggle('ustunde', !!(this.nisanli && this.nisanli.varlik));
      this.kumeler = this.kumeler.filter(function (k) { k.yas = t - k.t; return k.yas < 2100; });
      var de = sinir((t - this.degisti) / 260, 0, 1);
      this.o.ciz({
        kamera: kam, zaman: this.az ? 0 : t, gunSaati: d.zaman, yagmur: d.yagmur, bloklar: d.bloklar, varliklar: this.uzak || this.s.seyir ? l : l.filter(function (v) { return Math.hypot(v.x - kam.x, v.z - kam.z) > 0.45 || Math.abs(v.y + 1 - kam.y) > 1.4; }), parcaciklar: this.kumeler,
        el: this.uzak || this.s.seyir || !d.cevrimici || b.kip === 3 || b.cekim ? null : { esya: de < 0.5 ? this.oncekiEl : this.eldeki, salla: this.vurus(t), in: de < 1 ? 1 - Math.abs(de * 2 - 1) : 0 },
        hedef: this.nisanli && !this.nisanli.varlik ? this.nisanli : null, cizgiler: this.s.cizgiler ? this.s.cizgiler() : null, isaret: d.yon ? { x: kon[0], y: 64, z: kon[2], yon: this.yon } : null
      });
      this.etiketler(l, t);
    },
    vurus: function (t) { var a = (t - this.sallandi) / 300; return a < 1 ? a : 0; },

    /** İsimler ve konuşma balonları: 3B resmin üstüne ayrı tuvalde. */
    etiketler: function (l, t) {
      var c = this.c, self = this, bos = true;
      c.setTransform(this.yo, 0, 0, this.yo, 0, 0); c.clearRect(0, 0, this.w, this.h); c.textAlign = 'center'; c.textBaseline = 'middle';
      l.forEach(function (v) {
        var by = self.balon[v.v.uuid], ad = v.tur === 'player' && !v.egil && !v.gorunmez && !v.ben || v.v.npc !== undefined ? v.ad : v.v.isim || '';
        if (by && by.son < t) { delete self.balon[v.v.uuid]; by = null; }
        if (!ad && !by) return;
        var p = self.o.ekran(v.x, v.y + (v.tur === 'player' || v.tur === 'villager' ? 2.35 : 1.7) * (v.boy || 1) - (v.egil ? 0.3 : 0), v.z);
        if (!p || p.uzak > 26) return;
        var x = p.x * self.w, y = p.y * self.h, b = sinir(110 / p.uzak, 13, 24); bos = false;
        c.font = Math.round(b) + 'px "Jersey 10", ui-monospace, monospace';
        if (ad) {
          var parca = ad.split(/(§.)/), g = c.measureText(ad.replace(/§./g, '')).width, xx = x - g / 2; c.fillStyle = 'rgba(0,0,0,.42)'; c.fillRect(xx - b * 0.25, y - b * 0.5, g + b * 0.5, b);
          c.fillStyle = '#fff'; c.textAlign = 'left';
          parca.forEach(function (q) { if (/^§.$/.test(q)) c.fillStyle = (self.s.renkler || {})[q[1]] || '#fff'; else { c.fillText(q, xx, y + 1); xx += c.measureText(q).width; } });
          c.textAlign = 'center';
        }
        if (by) {
          var yazi = by.yazi.replace(/§./g, ''); if (yazi.length > 34) yazi = yazi.slice(0, 33) + '…';
          c.font = Math.round(sinir(b, 16, 22)) + 'px "Jersey 10", ui-monospace, monospace'; var w = c.measureText(yazi).width + 16, yy = y - b * 0.9 - 14; x = sinir(x, w / 2 + 4, self.w - w / 2 - 4); yy = Math.max(62, yy);
          c.fillStyle = 'rgba(244,244,238,.96)'; c.fillRect(x - w / 2, yy - 12, w, 24); c.beginPath(); c.moveTo(x - 5, yy + 12); c.lineTo(x + 5, yy + 12); c.lineTo(x, yy + 18); c.fill(); c.fillStyle = '#23241f'; c.fillText(yazi, x, yy);
          self.hareketli = true;
        }
      });
      // Levhaların yazısı (kap.js): yaklaşınca okunur
      (this.d.levhalar || []).forEach(function (l) {
        var p = self.o.ekran(l.x, l.y, l.z);
        if (!p || p.uzak > 12) return;
        var b = sinir(90 / p.uzak, 14, 26), y = p.y * self.h - b * 1.6, s = l.satir.filter(Boolean); c.font = Math.round(b) + 'px "Jersey 10", ui-monospace, monospace';
        var g = Math.max.apply(null, s.map(function (x) { return c.measureText(x).width; })) + b * 0.7;
        c.fillStyle = 'rgba(214,180,120,.94)'; c.fillRect(p.x * self.w - g / 2, y - b * 0.6, g, s.length * b + b * 0.25); c.fillStyle = '#2a1c0c';
        s.forEach(function (x, i) { c.fillText(x, p.x * self.w, y + i * b); });
      });
    }
  };

  Sahne3b.modul = modul;
  /** 3B açılabilir mi? Sonuç saklanır. */
  Sahne3b.uygun = function () {
    if (Sahne3b.cevap === undefined) {
      try { var g = document.createElement('canvas').getContext('webgl2'); Sahne3b.cevap = !!g && !/[?&]duz\b/.test(location.search); if (g) { var u = g.getExtension('WEBGL_lose_context'); if (u) u.loseContext(); } } catch (e) { Sahne3b.cevap = false; }
    }
    return Sahne3b.cevap;
  };
  /** Varlığın küçük 3B resmi (dunya3b.js, portre). Çizici daha yüklenmediyse false: çağıran düz resmini çizer. */
  Sahne3b.portre = function (tuval, v, p) { if (!CIZICI) return false; try { CIZICI.portre(tuval, v, p, { piksel: S.piksel }); return true; } catch (e) { return false; } };
  window.BootSahne3b = Sahne3b;
})();
