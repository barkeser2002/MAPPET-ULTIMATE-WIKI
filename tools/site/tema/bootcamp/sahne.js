/* Mappet Bootcamp: taklit dünyanın eşölçülü çizimi (canvas).
   Yalnızca gösterir; dünyanın kuralları taklit.js'tedir. */
(function () {
  'use strict';

  var S = window.BootSimge;
  var SAYDAM = { air: 1, glass: 1, leaves: 1, ice: 1, water: 1, torch: 1, fire: 1, tallgrass: 1, slime: 1 };
  var DUMAN = { explode: '#e8e8e0', largeexplode: '#e8e8e0', hugeexplosion: '#e8e8e0', cloud: '#ffffff', smoke: '#4a4a46', largesmoke: '#3a3a36', flame: '#ffa02e', lava: '#ff6a1a',
    heart: '#ef3b3b', reddust: '#e0200f', portal: '#a55be0', enchantmenttable: '#c9b6ff', happyVillager: '#58cc5c', angryVillager: '#8a3a2a', note: '#67d8ef', crit: '#ffe9ad',
    magicCrit: '#6ff0f0', spell: '#e9ebff', witchMagic: '#c03be0', endRod: '#fff6e0', dragonbreath: '#d060e0', totem: '#ffe763', splash: '#7aa8ff', snowballpoof: '#ffffff', slime: '#7ec96c', sweepAttack: '#ffffff', fireworksSpark: '#ffffff' };

  /** ayar (isteğe bağlı): sabit {x,y,z} kamerayı oraya çiviler; duzen(g, y) ekrana göre {olcek, x, y} verir
      (x, y: kameranın baktığı noktanın ekrandaki oranı). */
  function Sahne(tuval, ayar) {
    this.ayar = ayar || {};
    this.t = tuval;
    this.c = tuval.getContext('2d');
    this.d = null;
    this.yer = {};          // uuid -> ekrandaki (yumuşatılmış) konum
    this.parca = [];
    this.balon = {};
    this.kam = null;
    this.sarsinti = 0;
    this.isaret = 0;
    this.kupler = {};
    this.az = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.boyutla();
    var self = this;
    if ('ResizeObserver' in window) new ResizeObserver(function () { self.boyutla(); self.uyan(); }).observe(tuval.parentNode);
    if (document.fonts && document.fonts.load) document.fonts.load('16px "Jersey 10"', 'Aşğ').then(function () { self.uyan(); });
  }

  Sahne.prototype = {
    boyutla: function () {
      var k = this.t.parentNode.getBoundingClientRect(), o = Math.min(2, window.devicePixelRatio || 1);
      if (!k.width || !k.height) return;
      this.w = k.width; this.h = k.height;
      this.o = o;
      this.t.width = Math.round(k.width * o); this.t.height = Math.round(k.height * o);
      var z = this.ayar.duzen ? this.ayar.duzen(k.width, k.height) : { olcek: Math.max(0.72, Math.min(1.25, k.width / 600)), x: k.width > 620 ? 0.62 : 0.5, y: k.height < 340 ? 0.44 : 0.56 }; // oyuncu sohbetin ve alttaki çubukların arkasında kalmasın
      this.olcek = z.olcek; this.mx = z.x; this.my = z.y;
      this.G = 20 * this.olcek; this.U = 10 * this.olcek; this.B = 23 * this.olcek;
      this.kupler = {};
      this.liste = null;
    },

    /** Dünya baştan kuruluyor: yenisi gelene kadar son kare ekranda kalır. */
    sifirla: function () { this.d = null; this.yer = {}; this.kam = null; this.balon = {}; this.parca = []; },

    guncelle: function (d) {
      var eski = this.d;
      this.d = d;
      if (!eski || JSON.stringify(eski.bloklar) !== JSON.stringify(d.bloklar)) this.liste = null;
      var self = this;
      this.varliklar().forEach(function (v) {
        var y = self.yer[v.uuid];
        if (!y || Math.hypot(y.x - v.x, y.z - v.z) > 6 || Math.abs(y.y - v.y) > 9) {
          if (y) self.sac('portal', y.x, y.y + 1, y.z, 18, 0.4, 0.8, 0.4);
          self.yer[v.uuid] = { x: v.x, y: v.y, z: v.z };
        }
      });
      this.uyan();
    },
    varliklar: function () { return (this.d.cevrimici ? [this.d.ben] : []).concat(this.d.varliklar); },

    olay: function (e) {
      if (e.t === 'parcacik') this.sac(e.ad, e.x, e.y, e.z, Math.max(1, e.n), e.dx || 0, e.dy || 0, e.dz || 0, e.hiz);
      else if (e.t === 'patlama') {
        this.sac('flame', e.x, e.y + 0.5, e.z, 40, e.guc / 3, e.guc / 3, e.guc / 3, 0.2);
        this.sac('cloud', e.x, e.y + 0.5, e.z, 50, e.guc / 2.5, e.guc / 2.5, e.guc / 2.5, 0.12);
        this.sarsinti = this.az ? 0 : 14;
      } else if (e.t === 'hasar') { var y = this.yer[e.kim]; if (y) { y.kizar = 12; this.sac('crit', y.x, y.y + 1.2, y.z, 6, 0.3, 0.3, 0.3); } }
      else if (e.t === 'blok') this.sac(e.id === 'air' ? 'smoke' : 'cloud', e.x + 0.5, e.y + 0.6, e.z + 0.5, 5, 0.3, 0.3, 0.3);
      else if (e.t === 'iksir') { var i = this.yer[e.kim]; if (i) this.sac('spell', i.x, i.y + 1, i.z, 14, 0.4, 0.7, 0.4); }
      else if (e.t === 'sohbet' && this.d && e.kim !== this.d.ben.uuid) this.balon[e.kim] = { yazi: e.yazi, son: performance.now() + 4000 };
      else return;
      this.uyan();
    },
    sac: function (ad, x, y, z, n, dx, dy, dz, hiz) {
      var renk = DUMAN[ad] || '#d9d9d2';
      n = Math.min(n, this.az ? 12 : 60);
      for (var i = 0; i < n && this.parca.length < 400; i++) {
        this.parca.push({ x: x + (Math.random() - 0.5) * 2 * dx, y: y + (Math.random() - 0.5) * 2 * dy, z: z + (Math.random() - 0.5) * 2 * dz,
          vy: 0.012 + Math.random() * 0.02 + (hiz || 0) * 0.05, vx: (Math.random() - 0.5) * (0.02 + (hiz || 0) * 0.3), vz: (Math.random() - 0.5) * (0.02 + (hiz || 0) * 0.3),
          o: 45 + Math.random() * 35, r: renk, b: ad === 'heart' ? 5 : 2 + Math.random() * 2.5 });
      }
    },

    uyan: function () {
      var self = this;
      if (this.isaret || !this.d) return;
      this.isaret = requestAnimationFrame(function () { self.isaret = 0; if (self.ciz()) self.uyan(); });
    },

    izdusum: function (x, y, z) {
      return [(x - z - (this.kam.x - this.kam.z)) * this.G + this.w * this.mx, (x + z - (this.kam.x + this.kam.z)) * this.U - (y - this.kam.y) * this.B + this.h * this.my];
    },
    blok: function (x, y, z) {
      var b = this.harita[x + ',' + y + ',' + z];
      return b || (y === 63 ? 'grass' : y > 63 || y < 0 ? 'air' : y > 59 ? 'dirt' : 'stone');
    },

    /** Kameranın gördüğü blokların arkadan öne sıralı listesi; yalnız dünya ya da kamera değişince kurulur. */
    listele: function () {
      var kx = Math.floor(this.kam.x), kz = Math.floor(this.kam.z), self = this, l = [];
      this.harita = {};
      this.d.bloklar.forEach(function (b) { self.harita[b[1] + ',' + b[2] + ',' + b[3]] = b[0]; });
      var yan = Math.ceil(this.w * Math.max(this.mx, 1 - this.mx) / this.G) + 2, on = Math.ceil(this.h / this.U / 1.6) + 6;
      function ekle(x, y, z) {
        var id = self.blok(x, y, z);
        if (id === 'air') return;
        if (!(SAYDAM[self.blok(x, y + 1, z)] || SAYDAM[self.blok(x + 1, y, z)] || SAYDAM[self.blok(x, y, z + 1)])) return;
        l.push({ x: x, y: y, z: z, id: id, k: x + y + z });
      }
      for (var a = -on; a <= on + 4; a++) for (var b = -yan; b <= yan; b++) {
        if ((a + b) & 1) continue;
        var x = kx + (a + b) / 2, z = kz + (a - b) / 2;
        for (var y = 58; y <= 63; y++) ekle(x, y, z);
      }
      this.d.bloklar.forEach(function (b) { if (b[2] > 63) ekle(b[1], b[2], b[3]); });
      l.sort(function (p, q) { return p.k - q.k; });
      this.liste = l;
      this.zemin = null;
      this.listeYeri = kx + ',' + kz;
    },
    kup: function (b) {
      var tur = b.id === 'grass' ? Math.floor(S.rasgele(((b.x * 73856093) ^ (b.z * 19349663)) >>> 0)() * 60) : 0;
      tur = tur > 7 ? tur % 4 : tur;
      var k = b.id + tur;
      return this.kupler[k] || (this.kupler[k] = S.kup(b.id, this.G, this.U, this.B, this.o, tur));
    },

    temizle: function () {
      this.c.setTransform(this.o, 0, 0, this.o, 0, 0);
      this.c.imageSmoothingEnabled = false;
      this.c.fillStyle = '#5f9a3b';
      this.c.fillRect(0, 0, this.w, this.h);
    },
    bas: function (b) {
      var p = this.izdusum(b.x, b.y + 1, b.z);
      if (p[0] < -this.G * 2 || p[0] > this.w + this.G * 2 || p[1] > this.h + 4 || p[1] < -this.B * 3) return;
      this.c.drawImage(this.kup(b), p[0] - this.G, p[1], this.G * 2 + 0.6, this.U * 2 + this.B + 0.6);
    },

    ciz: function () {
      var c = this.c, self = this, d = this.d, surer = false, i;
      if (!this.w || !this.d) return false;

      this.varliklar().forEach(function (v) {
        var y = self.yer[v.uuid];
        ['x', 'y', 'z'].forEach(function (e) {
          var f = v[e] - y[e];
          if (Math.abs(f) > 0.004) { y[e] += f * 0.35; surer = true; } else y[e] = v[e];
        });
        if (y.kizar) { y.kizar--; surer = true; }
      });
      var odak = this.ayar.sabit || this.yer[d.ben.uuid] || { x: 0.5, y: 64, z: 0.5 };
      var hy = Math.max(64, odak.y) > 67 ? odak.y - 3 : 64;
      if (!this.kam || Math.hypot(this.kam.x - odak.x, this.kam.z - odak.z) > 12) this.kam = { x: odak.x, y: hy, z: odak.z };
      ['x', 'z'].forEach(function (e) { var f = odak[e] - self.kam[e]; if (Math.abs(f) > 0.01) { self.kam[e] += f * 0.12; surer = true; } });
      var fy = hy - this.kam.y;
      if (Math.abs(fy) > 0.01) { this.kam.y += fy * 0.15; surer = true; }
      if (!this.liste || this.listeYeri !== Math.floor(this.kam.x) + ',' + Math.floor(this.kam.z)) this.listele();

      // Kamera sabitse zemin bir kez çizilip saklanır; üstündeki hiçbir şeyi örtemez.
      var liste = this.liste;
      if (this.ayar.sabit) {
        if (!this.zemin) {
          this.zemin = document.createElement('canvas');
          this.zemin.width = this.t.width; this.zemin.height = this.t.height;
          this.c = this.zemin.getContext('2d');
          this.temizle();
          this.liste.forEach(function (b) { if (b.y < 64) self.bas(b); });
          this.c = c;
          this.ustu = this.liste.filter(function (b) { return b.y > 63; });
        }
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.drawImage(this.zemin, 0, 0);
        c.setTransform(this.o, 0, 0, this.o, 0, 0);
        c.imageSmoothingEnabled = false;
        liste = this.ustu;
      } else this.temizle();
      if (this.sarsinti > 0) { this.sarsinti--; surer = true; c.translate((Math.random() - 0.5) * this.sarsinti, (Math.random() - 0.5) * this.sarsinti); }

      var v = this.varliklar().map(function (v) { var y = self.yer[v.uuid]; return { v: v, y: y, k: Math.floor(y.x) + Math.floor(y.z) + Math.floor(y.y) + 0.5 }; })
        .sort(function (a, b) { return a.k - b.k; });
      var sira = 0;
      for (i = 0; i < liste.length; i++) {
        while (sira < v.length && v[sira].k < liste[i].k) this.varlik(v[sira++]);
        this.bas(liste[i]);
      }
      while (sira < v.length) this.varlik(v[sira++]);

      this.parca = this.parca.filter(function (q) {
        q.x += q.vx; q.y += q.vy; q.z += q.vz;
        var e = self.izdusum(q.x, q.y, q.z), b = q.b * self.olcek;
        c.globalAlpha = Math.min(1, q.o / 14);
        c.fillStyle = q.r;
        c.fillRect(e[0] - b / 2, e[1] - b / 2, b, b);
        return --q.o > 0;
      });
      c.globalAlpha = 1;
      if (this.parca.length) surer = true;

      var gece = d.zaman > 13000 && d.zaman < 23000;
      if (gece) { c.fillStyle = 'rgba(12,16,52,.52)'; c.fillRect(-20, -20, this.w + 40, this.h + 40); }
      if (d.yagmur) {
        c.fillStyle = 'rgba(40,50,70,.22)'; c.fillRect(-20, -20, this.w + 40, this.h + 40);
        c.strokeStyle = 'rgba(150,185,255,.55)'; c.lineWidth = 1.5; c.beginPath();
        var t = this.az ? 0 : performance.now() / 3;
        for (i = 0; i < 70; i++) { var yx = (i * 97) % (this.w + 40), yy = (i * 151 + t * (1 + (i % 3) * 0.2)) % (this.h + 40) - 20; c.moveTo(yx, yy); c.lineTo(yx - 3, yy + 14); }
        c.stroke();
        if (!this.az) surer = true;
      }
      v.forEach(function (x) { if (self.etiket(x)) surer = true; });
      return surer;
    },

    // ---- Varlıklar: kutulardan kurulu figürler. Ölçü birimi blok/16. ----

    kutu: function (x, y, z, w, h, d, renk) {
      var c = this.c, self = this;
      function n(a, b, e) { return self.izdusum(a, b, e); }
      function yuz(k, r, golge) {
        c.beginPath(); c.moveTo(k[0][0], k[0][1]); for (var i = 1; i < 4; i++) c.lineTo(k[i][0], k[i][1]); c.closePath();
        c.fillStyle = r; c.fill();
        if (golge) { c.fillStyle = 'rgba(12,10,30,' + golge + ')'; c.fill(); }
      }
      yuz([n(x, y + h, z), n(x + w, y + h, z), n(x + w, y + h, z + d), n(x, y + h, z + d)], renk);
      yuz([n(x, y + h, z + d), n(x + w, y + h, z + d), n(x + w, y, z + d), n(x, y, z + d)], renk, 0.14);
      yuz([n(x + w, y + h, z + d), n(x + w, y + h, z), n(x + w, y, z), n(x + w, y, z + d)], renk, 0.32);
    },
    leke: function (x, y, z, w, h, renk) {     // +z yüzüne küçük kare (göz, ağız)
      var c = this.c, a = this.izdusum(x, y + h, z), b = this.izdusum(x + w, y + h, z), e = this.izdusum(x + w, y, z), f = this.izdusum(x, y, z);
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(e[0], e[1]); c.lineTo(f[0], f[1]); c.closePath(); c.fillStyle = renk; c.fill();
    },
    varlik: function (k) {
      var v = k.v, y = k.y, self = this, b = 1 / 16, c = this.c;
      var zemin = this.izdusum(y.x, Math.min(y.y, y.y), y.z);
      // Gölge: havadaysa yere düşer
      var g = this.izdusum(y.x, Math.max(64, Math.min(y.y, 64)), y.z);
      if (this.d.yon && v.uuid === this.d.ben.uuid) this.yonOku(y, v.yaw);
      if (y.y >= 64) { c.fillStyle = 'rgba(10,12,8,.28)'; c.beginPath(); c.ellipse(g[0], g[1], this.G * 0.55, this.U * 0.55, 0, 0, 7); c.fill(); }
      if (v.gorunmez) return;
      function kutu(x, yy, z, w, h, d, r) { self.kutu(y.x + x * b, y.y + yy * b, y.z + z * b, w * b, h * b, d * b, y.kizar ? '#e8574f' : r); }
      function leke(x, yy, z, w, h, r) { self.leke(y.x + x * b, y.y + yy * b, y.z + z * b, w * b, h * b, r); }
      var insan = { player: 1, zombie: 1, skeleton: 1, husk: 1, stray: 1, villager: 1, witch: 1, enderman: 1, zombie_villager: 1, zombie_pigman: 1, blaze: 1, armor_stand: 1 };
      if (insan[v.tur]) {
        var GOMLEK = ['#e08a3c', '#a55be0', '#e2525c', '#58a85c', '#d8b93c'];
        var ben = v.uuid === this.d.ben.uuid;
        var r = v.tur === 'player' ? { deri: '#e0a983', sac: ben ? '#4a3020' : ['#2a2019', '#8a5a2b', '#c9a24a'][S.tohumla(v.ad) % 3], ust: ben ? '#35b8c9' : GOMLEK[S.tohumla(v.ad) % 5], alt: '#3d4a86', goz: '#2b2b5a' }
          : v.tur === 'zombie' || v.tur === 'husk' || v.tur === 'zombie_villager' ? { deri: '#5f9a4c', sac: '#4b8239', ust: '#2f8f94', alt: '#443c84', goz: '#16210f' }
            : v.tur === 'villager' || v.tur === 'witch' ? { deri: '#c99578', sac: '#b98468', ust: '#74513a', alt: '#5a3f2c', goz: '#2d5a2d' }
              : v.tur === 'enderman' ? { deri: '#1c1a20', sac: '#17151a', ust: '#1c1a20', alt: '#17151a', goz: '#d86ff0' } : { deri: '#c9c9c2', sac: '#b8b8b0', ust: '#b8b8b0', alt: '#a8a8a0', goz: '#2a2a28' };
        var e = v.egil ? 3 : 0, kol = v.tur === 'zombie' || v.tur === 'husk';
        kutu(-4, 0, -2, 4, 12 - e, 4, r.alt); kutu(0, 0, -2, 4, 12 - e, 4, r.alt);
        if (kol) { kutu(-8, 20, -2, 4, 4, 12, r.deri); } else kutu(-8, 12 - e, -2, 4, 12, 4, r.deri);
        kutu(-4, 12 - e, -2 + e * 0.4, 8, 12, 4, r.ust);
        if (kol) kutu(4, 20, -2, 4, 4, 12, r.deri); else { kutu(4, 12 - e, -2, 4, 12, 4, r.deri); kutu(4, 20 - e, -2, 4, 4.2, 4, r.ust); }
        kutu(-4, 24 - e, -4 + e, 8, 6, 8, r.deri); kutu(-4, 30 - e, -4 + e, 8, 2.4, 8, r.sac);
        leke(-3, 27 - e, 4.05 + e, 2, 1.4, '#ffffff'); leke(1, 27 - e, 4.05 + e, 2, 1.4, '#ffffff');
        leke(-2, 27 - e, 4.06 + e, 1, 1.4, r.goz); leke(1, 27 - e, 4.06 + e, 1, 1.4, r.goz);
        if (v.tur === 'villager') kutu(-1, 24.5, 4, 2, 4, 2, r.deri);
      } else if (v.tur === 'creeper') {
        kutu(-4, 0, -6, 8, 6, 4, '#3f8f3a'); kutu(-4, 6, -2, 8, 12, 4, '#58b04c'); kutu(-4, 0, 2, 8, 6, 4, '#3f8f3a'); kutu(-4, 18, -4, 8, 8, 8, '#5fbd52');
        leke(-3, 22, 4.05, 2, 2, '#14210f'); leke(1, 22, 4.05, 2, 2, '#14210f'); leke(-1, 19, 4.05, 2, 3, '#14210f');
      } else if (v.tur === 'chicken') {
        kutu(-2, 0, -1, 1, 5, 1, '#e0a11b'); kutu(1, 0, -1, 1, 5, 1, '#e0a11b'); kutu(-3, 5, -4, 6, 6, 8, '#f4f4ee'); kutu(-2, 9, 3, 4, 6, 3, '#ffffff'); kutu(-2, 11, 6, 4, 2, 2, '#e0a11b');
        leke(-2, 13, 6.05, 1, 1, '#1b1a17'); leke(1, 13, 6.05, 1, 1, '#1b1a17');
      } else if (v.tur === 'tnt') { this.c.drawImage(this.kup({ id: 'tnt', x: 0, z: 0 }), zemin[0] - this.G, zemin[1] - this.B - this.U, this.G * 2, this.U * 2 + this.B); }
      else if (v.tur === 'arrow' || v.tur === 'snowball' || v.tur === 'fireball') kutu(-2, 4, -2, 4, 4, 4, v.tur === 'fireball' ? '#ff8a2a' : '#e8e8e0');
      else if (v.tur !== 'lightning_bolt') {
        var h = { pig: ['#f0a0a0', '#e58c8c'], cow: ['#4f3826', '#e8e8e0'], sheep: ['#f0f0ea', '#d8b8a0'], horse: ['#8a5a2b', '#6d4520'], wolf: ['#d8d4cc', '#c4bfb5'], spider: ['#2e2723', '#231d1a'], slime: ['#7ec96c', '#5aa84a'], bat: ['#3a2e28', '#2a211d'] }[v.tur] || ['#a89880', '#8f806a'];
        kutu(-5, 0, -7, 3, 7, 3, h[0]); kutu(2, 0, -7, 3, 7, 3, h[0]); kutu(-5, 6, -8, 10, 9, 15, h[0]); kutu(-5, 0, 4, 3, 7, 3, h[0]); kutu(2, 0, 4, 3, 7, 3, h[0]);
        kutu(-4, 9, 7, 8, 8, 6, h[1]); leke(-3, 13, 13.05, 1.5, 1.5, '#1b1a17'); leke(1.5, 13, 13.05, 1.5, 1.5, '#1b1a17');
        if (v.tur === 'pig') { kutu(-2, 10, 13, 4, 3, 1, '#d87a7a'); }
      }
      if (v.yan) this.sac('flame', y.x, y.y + 1, y.z, 1, 0.3, 0.8, 0.3);
    },

    /** Yönle ilgili derslerde oyuncunun baktığı tarafı yerde ok olarak gösterir. */
    yonOku: function (y, yaw) {
      var a = yaw * Math.PI / 180, dx = -Math.sin(a), dz = Math.cos(a), c = this.c, self = this;
      function n(ileri, yan) { return self.izdusum(y.x + dx * ileri - dz * yan, 64.02, y.z + dz * ileri + dx * yan); }
      c.beginPath();
      [n(0.6, 0.12), n(1.7, 0.12), n(1.7, 0.36), n(2.4, 0), n(1.7, -0.36), n(1.7, -0.12), n(0.6, -0.12)].forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); });
      c.closePath(); c.fillStyle = '#ffe763'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#3f3a10'; c.stroke();
    },

    yaziTipi: function (b) { return Math.round(b * Math.max(0.9, this.olcek)) + 'px "Jersey 10", ui-monospace, monospace'; },
    etiket: function (k) {
      var c = this.c, v = k.v, surer = false;
      var p = this.izdusum(k.y.x, k.y.y + (v.tur === 'player' ? 2.25 : 1.9), k.y.z);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      var by = this.balon[v.uuid];
      if (by && by.son > performance.now()) {
        surer = true;
        c.font = this.yaziTipi(18);
        var yazi = by.yazi.replace(/§./g, '');
        if (yazi.length > 34) yazi = yazi.slice(0, 33) + '…';
        var w = c.measureText(yazi).width + 14;
        c.fillStyle = 'rgba(244,244,238,.95)'; c.fillRect(p[0] - w / 2, p[1] - 34, w, 20);
        c.beginPath(); c.moveTo(p[0] - 4, p[1] - 14); c.lineTo(p[0] + 4, p[1] - 14); c.lineTo(p[0], p[1] - 9); c.fill();
        c.fillStyle = '#23241f'; c.fillText(yazi, p[0], p[1] - 24);
      }
      if (v.tur === 'player' && !v.egil) {
        c.font = this.yaziTipi(18);
        var g = c.measureText(v.ad).width + 8;
        c.fillStyle = 'rgba(0,0,0,.42)'; c.fillRect(p[0] - g / 2, p[1] - 8, g, 16);
        c.fillStyle = '#ffffff'; c.fillText(v.ad, p[0], p[1]);
      }
      return surer;
    }
  };

  window.BootSahne = Sahne;
})();
