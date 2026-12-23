/* Mappet Bootcamp: createUI penceresinin oyuncunun ekranındaki yarısı.

   Pencereyi sunucu (uiyap.js) tarif eder; burada oyuncunun oyunu gibi davranılır: bileşenler dizilir,
   basılan ve yazılan değerler birikir, sırası gelince sunucuya yollanır. Çizim yoktur: tarayıcıda
   uiciz.js bunu çizer, denetimlerde (denetim.js) aynı kurallar çizmeden işler.

   Kurallar Mappet'in UIContext ve bileşen sınıflarıyla McLib'in sütun, satır ve ızgara dizicilerinden
   öğrenildi. Bütün ölçüler tam sayıdır, kesir atılır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(); else kok.UIIstemci = kur();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SATIR = 12, YAZI = 9, OGE = 16;      // metin satırı, yazı boyu ve liste ögesinin piksel ölçüsü
  var t = Math.trunc;

  // ---- Yazı ----

  var DAR = { ' ': 4, '!': 2, '"': 5, '\'': 3, '(': 5, ')': 5, '*': 5, ',': 2, '.': 2, ':': 2, ';': 2, '<': 5, '>': 5, '@': 7, I: 4, '[': 4, ']': 4, '`': 3, f: 5, i: 2, 'ı': 3, k: 5, l: 3, t: 4, '{': 5, '|': 2, '}': 5, '~': 7, 'İ': 4 };
  /** Yazının Minecraft yazı tipindeki yaklaşık genişliği; renk kodları yer tutmaz, kalın harf 1 piksel geniştir. */
  function yaziGen(s) {
    var g = 0, kalin = false; s = String(s);
    for (var i = 0; i < s.length; i++) {
      if (s[i] === '§' && i + 1 < s.length) { var k = s[++i].toLowerCase(); if (k === 'l') kalin = true; else if (/[0-9a-fr]/.test(k)) kalin = false; continue; }
      g += (DAR[s[i]] || 6) + (kalin ? 1 : 0);
    }
    return g;
  }
  /** Yazıyı kelime aralarından böler; satır başına bir önceki renk taşınır. */
  function satirlar(s, gen) {
    var l = [];
    String(s).split('\n').forEach(function (p) {
      var satir = '', renk = '';
      p.split(/(?<= )/).forEach(function (k) {
        if (satir && yaziGen(satir + k.trimEnd()) > gen) { l.push(satir.trimEnd()); (satir.match(/§./g) || []).forEach(function (r) { renk = /[0-9a-fr]/i.test(r[1]) ? r : renk + r; }); satir = renk; }
        while (yaziGen(k) > gen && gen > 6) { var n = 1; while (yaziGen(k.slice(0, n + 1)) <= gen) n++; l.push(satir + k.slice(0, n)); satir = ''; k = k.slice(n); }
        satir += k;
      });
      l.push(satir);
    });
    return l;
  }
  /** Mappet etiketlerde [ işaretini renk işareti sayar; gerçek köşeli parantez \[ diye yazılır. */
  function renkle(s) { return String(s).replace(/\\\[|\[/g, function (m) { return m === '[' ? '§' : '['; }); }

  // ---- Tuşlar: script LWJGL numarası kullanır, tarayıcı ad verir ----

  var TUS = { Escape: 1, Minus: 12, Equal: 13, Backspace: 14, Tab: 15, BracketLeft: 26, BracketRight: 27, Enter: 28, Semicolon: 39, Quote: 40, Backquote: 41, Backslash: 43, Comma: 51, Period: 52, Slash: 53, Space: 57, Home: 199, ArrowUp: 200, PageUp: 201, ArrowLeft: 203, ArrowRight: 205, End: 207, ArrowDown: 208, PageDown: 209, Insert: 210, Delete: 211 };
  '1234567890'.split('').forEach(function (k, i) { TUS['Digit' + k] = 2 + i; });
  ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].forEach(function (s, i) { s.split('').forEach(function (k, j) { TUS['Key' + k] = [16, 30, 44][i] + j; }); });
  for (var f = 1; f <= 10; f++) TUS['F' + f] = 58 + f;
  TUS.F11 = 87; TUS.F12 = 88;

  // ---- Yerleşim ----

  function gez(n, f, ata) { (n.ic || []).forEach(function (c) { f(c, n); gez(c, f, n); }); }

  /** eski: { no: genişlik }, bir önceki dizilişten. Mappet iç içe ızgaranın boyunu o genişlikle hesaplar. */
  function Dizici(eski) { this.gen = eski; this.liste = []; }
  Dizici.prototype = {
    en: function (n, ata) { return (ata ? t(ata.w * n.w.r) : t(n.w.r)) + n.w.o; },
    boy: function (n, ata, gen) {
      var h = this.icBoy(n, gen);
      if (h) return h;
      if (n.tur === 'text') return Math.max(1, gen > 0 ? satirlar(n.goz, gen).length : 1) * SATIR - (SATIR - YAZI);
      return (ata ? t(ata.h * n.h.r) : t(n.h.r)) + n.h.o;
    },
    /** Kutunun içindekilerden çıkan boyu; 0 dönerse kendi boyu geçer. */
    icBoy: function (n, gen) {
      var s = this, ic = n.ic || [], p = 2 * n.dolgu;
      if (n.yon === 'sutun') return n.kaydir ? 0 : ic.reduce(function (h, c, i) { return h + s.boy(c, null, s.gen[c.no] || 0) + c.m[0] + c.m[1] + (i ? n.aralik : 0); }, p);
      if (n.yon === 'satir') { var e = ic.reduce(function (h, c) { return Math.max(h, s.boy(c, null, s.gen[c.no] || 0) + c.m[0] + c.m[1]); }, 0); return e + p; }
      if (n.yon !== 'izgara') return 0;
      var y = 0, sat = 0, x = 0, hucre = n.gen || t((gen - p - n.aralik * (n.adet - 1)) / n.adet);
      ic.forEach(function (c, i) {
        if (n.gen ? x + n.gen > gen - p : i && i % n.adet === 0) { y += sat + n.aralik; sat = 0; x = 0; }
        var h = s.boy(c, null, s.gen[c.no] || 0);
        sat = Math.max(sat, h > 0 ? h : hucre); x += n.gen + n.aralik;
      });
      return y + sat + p;
    },
    koy: function (n, x, y, w, h, ust) {
      var a = { n: n, x: x, y: y, w: w, h: h, ust: ust };
      this.gen[n.no] = w; this.liste.push(a);
      if (n.ic) this.diz(n, a);
    },
    diz: function (n, a) {
      var s = this, ic = n.ic, p = n.dolgu, m = n.aralik, x = a.x + p, y = a.y + p, icW = a.w - 2 * p;
      a.boyu = 0;
      if (n.yon === 'sutun') {
        ic.forEach(function (c) {
          var w = n.gen || (n.yatay ? s.en(c, null) : icW), h = s.boy(c, null, s.gen[c.no] || 0);
          if (n.yatay) { s.koy(c, x + c.m[2], y + c.m[0], w, h || a.h - 2 * p, a); x += w + m + c.m[2] + c.m[3]; } else { s.koy(c, x + c.m[2], y + c.m[0], w, h, a); y += h + m + c.m[0] + c.m[1]; }
        });
        a.boyu = (n.yatay ? x - a.x : y - a.y) - (ic.length ? m : 0) + p;
      } else if (n.yon === 'satir') {
        var bos = icW - m * (ic.length - 1), pay = 0, gen = ic.map(function (c) { var w = n.gen || s.en(c, null); if (w) bos -= w; else pay++; return w; });
        var hisse = pay ? t(bos / pay) : 0, artan = pay ? bos - hisse * pay : 0, orta = t(ic.length / 2);
        ic.forEach(function (c, i) {
          var w = gen[i] || hisse + (i === orta ? artan : 0), h = s.boy(c, null, s.gen[c.no] || 0) || a.h - 2 * p;
          s.koy(c, x + c.m[2], y + c.m[0], w, h, a); x += w + m + c.m[2] + c.m[3];
        });
      } else if (n.yon === 'izgara') {
        var sat = 0, i = 0, dx = 0, hucre = n.gen || t((icW - m * (n.adet - 1)) / n.adet);
        ic.forEach(function (c) {
          if (n.gen ? dx + n.gen > icW : i && i % n.adet === 0) { y += sat + m; sat = 0; i = 0; dx = 0; }
          var h = s.boy(c, null, s.gen[c.no] || 0);
          if (h <= 0) h = hucre;
          sat = Math.max(sat, h);
          s.koy(c, x + (n.gen ? dx : (hucre + m) * i), y, hucre, h, a); i++; dx += n.gen + m;
        });
      } else {
        a.boyu = n.boyu || 0;
        ic.forEach(function (c) {
          var w = s.en(c, a); s.gen[c.no] = w;
          var h = s.boy(c, a, w);
          s.koy(c, a.x + t(a.w * c.x.r) + c.x.o - t(c.x.a * w), a.y + t(a.h * c.y.r) + c.y.o - t(c.y.a * h), w, h, a);
        });
      }
    }
  };

  // ---- Pencere ----

  /** e: sunucunun yolladığı pencere. s: { yolla(paket), saat() }; saat milisaniye verir. */
  function Istemci(e, s) {
    var self = this;
    this.s = s; this.no = e.no; this.arka = e.arka; this.kapanir = e.kapanir; this.gecis = e.gecis; this.kurallar = e.kurallar || []; this.baglar = e.baglar || {};
    this.kok = JSON.parse(JSON.stringify(e.kok)); this.son = ''; this.veri = {}; this.vakit = null; this.sayac = []; this.gen = {}; this.kay = {};
    gez(this.kok, function (n) { if (n.id && n.tur !== 'layout') self.ilkDeger(n); if (n.id && (n.tur === 'button' || n.tur === 'icon')) self.sayac.push(n.id); });
    gez(this.kok, function (n) { self.goster(n); });
    this.bagla();
  }

  Istemci.prototype = {
    /** Bileşenin açılıştaki değeri; hepsi ilk pakette sunucuya gider. */
    ilkDeger: function (n) { ilkVeri(n, this.veri); },
    bul: function (id) { var s = null; gez(this.kok, function (n) { if (!s && n.id === id) s = n; }); return s; },
    noluBul: function (no) { var s = null; gez(this.kok, function (n) { if (n.no === no) s = n; }); return s; },

    // ---- Bağlamalar: ${id}, {{if:id|a|b}}, {{eq:id|değer|a|b}} ----

    deger: function (ad, bag) {
      ad = String(ad).trim();
      var g = this.baglar, ozel = /^(ui_)?(last|hotkey|context|closed)$/.test(ad), b = bag && Object.keys(bag).length;
      if (b && ad in bag) ad = bag[ad]; else if (ad in g) ad = g[ad]; else if ((b || Object.keys(g).length) && !ozel) return '';
      if (/^(ui_)?last$/.test(ad)) return this.son;
      if (/^(ui_)?(hotkey|context)$/.test(ad)) return '';
      if (/^(ui_)?closed$/.test(ad)) return 'false';
      var v = this.veri[ad];
      return v === undefined ? '' : v && v.$ondalik !== undefined ? javaOndalik(v.$ondalik) : v && typeof v === 'object' ? JSON.stringify(v) : String(v);
    },
    coz: function (s, bag) {
      var self = this;
      if (!s) return '';
      return String(s).replace(/\{\{([^{}]+)}}/g, function (_, g) {
        var p = g.slice(3).split('|');
        if (/^if:/.test(g) && p.length > 2) return dogruMu(self.deger(p[0], bag)) ? p[1] : p[2];
        if (/^eq:/.test(g) && p.length > 3) return self.deger(p[0], bag) === self.coz(p[1], bag) ? p[2] : p[3];
        return '';
      }).replace(/\$\{([^}]+)}/g, function (_, ad) { return self.deger(ad, bag); });
    },
    goster: function (n) {
      if (n.yazi !== undefined) n.goz = n.tur === 'textbox' || n.tur === 'textarea' ? n.yazi : renkle(this.coz(n.yazi, n.bag));
      if (n.simge !== undefined) n.simgeGoz = this.coz(n.simge, n.bag);
      n.ipGoz = n.ipucu ? renkle(this.coz(n.ipucu, n.bag)) : '';
    },
    bagla: function () {
      var self = this;
      gez(this.kok, function (n) { if (n.id) self.goster(n); });
      this.kurallar.forEach(function (k) {
        var n = self.bul(k.hedef), v = self.coz(k.kalip), r, o = k.ozellik;
        if (!n) return;
        if (o === 'label' && n.yazi !== undefined) { n.yazi = v; self.goster(n); }
        else if (o === 'tooltip') { n.ipucu = v; self.goster(n); }
        else if (o === 'icon' && n.simge !== undefined) { n.simge = v; self.goster(n); }
        else if (o === 'visible') n.gorunur = dogruMu(v);
        else if (o === 'enabled') n.acik = dogruMu(v);
        else if (o === 'state' && n.tur === 'toggle') n.durum = dogruMu(v);
        else if (o === 'color' || o === 'background') { r = parseInt(v.replace(/^(#|0x)/i, ''), 16); if (!isNaN(r)) n[o === 'color' ? 'renk' : 'zemin'] = r | 0; }
        else if (o === 'values' && n.liste) { n.liste = v.split(/\n/.test(v) ? '\n' : /;/.test(v) ? ';' : ',').map(function (x) { return x.trim(); }).filter(Boolean); n.secili = -1; }
        else if (o === 'selected' && n.liste) { r = parseInt(v, 10); if (!isNaN(r)) n.secili = r; }
        else if (/^[xywh]$/.test(o) && v.trim() !== '' && !isNaN(Number(v))) n[o].r = Number(v);
      });
    },

    // ---- Sunucuya giden ----

    /** Bir bileşen değişti. Gecikme bitmeden başka değer değişirse ikisi aynı pakette gider. */
    kirlet: function (n) {
      this.son = n.id; this.bagla();
      if (n.gecikme <= 0) this.gonder(); else this.vakit = this.s.saat() + n.gecikme;
    },
    gonder: function () {
      var v = this.veri, kalan = {}, son = this.son;
      this.vakit = null;
      this.sayac.forEach(function (id) { if (id in v) kalan[id] = v[id]; });
      this.veri = kalan;
      this.s.yolla({ veri: v, son: son });
    },
    /** Süresi dolan gecikmeli değişikliği yollar. */
    tik: function () { if (this.vakit !== null && this.s.saat() >= this.vakit) this.gonder(); },
    bas: function (n) { if (n.id) { this.veri[n.id] = (this.veri[n.id] || 0) + 1; this.kirlet(n); } },
    yaz: function (n, s) { n.yazi = n.goz = n.enCok ? String(s).slice(0, n.enCok) : String(s); if (n.id) { this.veri[n.id] = n.yazi; this.kirlet(n); } },
    cevir: function (n) { n.durum = !n.durum; if (n.id) { this.veri[n.id] = n.durum; this.kirlet(n); } },
    sec: function (n, i) { if (i < 0 || i >= n.liste.length) return; n.secili = i; if (n.id) { this.veri[n.id] = n.liste[i]; this.veri[n.id + '.index'] = i; this.kirlet(n); } },
    sayi: function (n, v) {
      v = Math.max(n.alt === null ? -Infinity : n.alt, Math.min(n.ust === null ? Infinity : n.ust, v));
      n.deger = n.tam ? t(v) : Math.round(v * 1e6) / 1e6;
      if (n.id) { this.veri[n.id] = n.tam ? n.deger : { $ondalik: n.deger }; this.kirlet(n); }
    },
    /** Tıklama alanı: x ve y alanın köşesinden, sonra 0 ile 1 arası oran, sonra fare tuşu. */
    alan: function (n, x, y, w, h, tus) { if (n.id) { this.veri[n.id] = [x, y, w ? x / w : 0, h ? y / h : 0, tus || 0]; this.kirlet(n); } },
    esyaSec: function (n, e, yuva) { n.esya = e; if (n.id) { this.veri[n.id] = e ? { id: 'minecraft:' + e.id, Count: e.n, Damage: e.meta || 0 } : { id: 'minecraft:air', Count: 0, Damage: 0 }; this.veri[n.id + '.slot'] = yuva; this.kirlet(n); } },
    /** Kısayol ve sağ tık menüsü yalnız adını yollar; bekleyen bir değişiklik varsa onun yerine o gider. */
    kisayol: function (ad) { if (this.vakit !== null) this.gonder(); else this.s.yolla({ tus: ad }); },
    menu: function (ad) { if (this.vakit !== null) this.gonder(); else this.s.yolla({ menu: ad }); },
    /** Basılan tuşa bağlı kısayolu arar. o: { kod, ctrl, shift, alt } */
    tus: function (o) {
      var s = null;
      function bak(n) { if (n.gorunur === false || n.acik === false) return; (n.tuslar || []).forEach(function (k) { if (!s && k.kod === o.kod && (!k.ctrl || o.ctrl) && (!k.shift || o.shift) && (!k.alt || o.alt)) s = k; }); (n.ic || []).forEach(bak); }
      bak(this.kok);
      if (s) this.kisayol(s.eylem);
      return !!s;
    },

    // ---- Sunucudan gelen ----

    /** Yalnız sunucunun yolladığı özellikler değişir; oyuncunun yazdığı öteki şeyler yerinde kalır. */
    guncelle: function (e) {
      var self = this, yeni = {}, degisti = false;
      gez(e.kok, function (n) { yeni[n.no] = n; });
      gez(this.kok, function (n) {
        var y = yeni[n.no];
        if (!y || y.surum === n.surum) return;
        for (var k in y.sur) if (y.sur[k] !== (n.sur || {})[k]) { n[k] = JSON.parse(JSON.stringify(y[k])); if (k === 'liste' && y.sur.secili === (n.sur || {}).secili) n.secili = -1; if (k === 'liste') n.degistiListe = (n.degistiListe || 0) + 1; }
        n.sur = Object.assign({}, y.sur); n.surum = y.surum; degisti = true;
        self.goster(n);
      });
      if (degisti) { this.bozuk = true; this.bagla(); }
      return degisti;
    },

    // ---- Yer ve tıklama ----

    /** Bileşenlerin yeri, çizim sırasıyla: [{ n, x, y, w, h, ust, boyu }]. Alan Minecraft pikseliyledir.
        Oyundaki gibi yalnız açılışta, pencere boyu değişince ve sunucudan güncelleme gelince yeniden dizilir. */
    yerlestir: function (W, H) {
      var metin = false, d, i;
      gez(this.kok, function (n) { metin = metin || n.tur === 'text'; });
      if (this.liste && !this.bozuk && !metin && W === this.W && H === this.H) return this.liste;
      // Boyu sayfa değiştirdiyse pencere o boyda yeni açılmış sayılır: Mappet açılışta bir kez dizer, sunucudan her değişiklik gelişinde bir kez daha.
      var tur = 1;
      if (W !== this.W || H !== this.H) { this.gen = {}; if (this.degisti) tur = 2; }
      this.degisti = this.degisti || this.liste && this.bozuk;
      this.bozuk = false;
      // Sarılan metin satır sayısını ilk çizimde öğrenir ve pencereyi bir kez daha dizdirir.
      for (i = 0; i < (metin ? 3 : tur); i++) { d = new Dizici(this.gen); d.koy(this.kok, 0, 0, W, H, null); }
      this.liste = d.liste; this.W = W; this.H = H;
      return d.liste;
    },
    kayma: function (a) { return Math.max(0, Math.min(this.kay[a.n.no] || 0, Math.max(0, a.boyu - (a.n.yatay ? a.w : a.h)))); },
    /** Ekrandaki gerçek yer: kaydırılan kutuların kayması düşülür, dışarıda kalan kırpılır. */
    ekranYeri: function (a) {
      var x = a.x, y = a.y, k = [0, 0, this.W, this.H], u;
      for (u = a.ust; u; u = u.ust) if (u.n.kaydir) { if (u.n.yatay) x -= this.kayma(u); else y -= this.kayma(u); }
      for (u = a.ust; u; u = u.ust) if (u.n.kaydir) { var r = this.ekranYeri(u); k = [Math.max(k[0], r.x), Math.max(k[1], r.y), Math.min(k[2], r.x + u.w), Math.min(k[3], r.y + u.h)]; break; }
      return { x: x, y: y, w: a.w, h: a.h, kirp: k };
    },
    acikMi: function (a) { for (; a; a = a.ust) if (!a.n.gorunur || !a.n.acik) return false; return true; },
    gorunurMu: function (a) { for (; a; a = a.ust) if (!a.n.gorunur) return false; return true; },
    /** Bu noktaya tıklanınca tıklamayı alan bileşen: üstte çizilen önce bakar. */
    noktada: function (x, y) {
      for (var i = this.liste.length - 1; i >= 0; i--) {
        var a = this.liste[i];
        if (!ALAN[a.n.tur] || a.n.tur === 'click' && !a.n.id || !this.acikMi(a)) continue;
        var r = this.ekranYeri(a), k = r.kirp;
        if (x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h && x >= k[0] && y >= k[1] && x < k[2] && y < k[3]) return a;
      }
      return null;
    },
    /** Kaydırılan bir kutunun içindeyse onu görünen yere getirir. */
    gorunsun: function (a) { for (var u = a.ust; u; u = u.ust) if (u.n.kaydir) { var f = u.n.yatay ? a.x - u.x : a.y - u.y, b = u.n.yatay ? [a.w, u.w] : [a.h, u.h], k = this.kayma(u); if (f < k || f + b[0] > k + b[1]) this.kay[u.n.no] = Math.max(0, f + b[0] - b[1] > 0 && f > k ? f + b[0] - b[1] : f); } },
    /** Bileşene ortasından tıklanabilir mi? Olmuyorsa nedenini yazar. */
    engel: function (a) {
      var ad = a.n.goz || a.n.id || a.n.tur, ust;
      if (!this.gorunurMu(a)) return '"' + ad + '" gizli';
      if (!this.acikMi(a)) return '"' + ad + '" kapalı (enabled(false))';
      if (a.h <= 0) return '"' + ad + '" bileşeninin yüksekliği 0; .h(20) gibi bir yükseklik ister';
      if (a.w <= 0) return '"' + ad + '" bileşeninin genişliği 0; .w(80) ya da .rw(1) gibi bir genişlik ister';
      if (/^(label|text|progress|graphics|layout)$/.test(a.n.tur)) return '"' + ad + '" basılan bir düğme değil, ' + ({ label: 'yazı (label)', text: 'yazı (text)' }[a.n.tur] || a.n.tur);
      this.gorunsun(a);
      var r = this.ekranYeri(a), x = r.x + r.w / 2, y = r.y + r.h / 2;
      if (x < 0 || y < 0 || x >= this.W || y >= this.H) return '"' + ad + '" ekranın dışında kalıyor';
      ust = this.noktada(x, y);
      return ust === a ? '' : ust ? '"' + ad + '" bileşeninin üstünü "' + (ust.n.goz || ust.n.id || ust.n.tur) + '" örtüyor' : '"' + ad + '" kaydırılan kutunun dışında kalıyor';
    }
  };

  var ALAN = { button: 1, icon: 1, toggle: 1, textbox: 1, textarea: 1, trackpad: 1, list: 1, item: 1, click: 1, morph: 1 };

  function javaOndalik(n) { return Number.isInteger(n) ? n + '.0' : String(n); }
  function dogruMu(s) { s = String(s).trim().toLowerCase(); return s !== '' && !/^(false|0|no|off|null)$/.test(s); }

  /** Bir bileşenin açılış değerini verilere yazar. Düğmenin sayacı 0'dan değil 1'den başlar. */
  function ilkVeri(n, v) {
    var id = n.id;
    if (!id) return;
    if (n.tur === 'button' || n.tur === 'icon') v[id] = (typeof v[id] === 'number' ? v[id] : 0) + 1;
    else if (n.tur === 'textbox' || n.tur === 'textarea') v[id] = n.yazi;
    else if (n.tur === 'toggle') v[id] = n.durum;
    else if (n.tur === 'trackpad') v[id] = n.tam ? t(n.deger || 0) : { $ondalik: n.deger || 0 };
    else if (n.tur === 'list') { var var_ = n.secili >= 0 && n.secili < n.liste.length; v[id + '.index'] = var_ ? n.secili : 0; v[id] = var_ ? n.liste[n.secili] : ''; }
    else if (n.tur === 'item') v[id] = n.esya ? { id: 'minecraft:' + n.esya.id, Count: n.esya.n, Damage: n.esya.meta || 0 } : { id: 'minecraft:air', Count: 0, Damage: 0 };
    else if (n.tur === 'click') v[id] = [0, 0, 0, 0, 0];
  }

  /** Çizilen şeklin ekrandaki yeri ve görünüp görünmediği. r: grafik bileşeninin yeri. */
  function sekilYeri(g, r) {
    var k = Object.assign({}, g), y = g.tur === 'text' ? [yaziGen(renkle(g.yazi)), YAZI] : g.tur === 'icon' ? [16, 16] : null;
    k.w = t(r.w * g.rw) + g.w; k.h = t(r.h * g.rh) + g.h;
    k.x = r.x + t(r.w * g.rx) + g.x - t(k.w * g.ax); k.y = r.y + t(r.h * g.ry) + g.y - t(k.h * g.ay);
    if (y) { k.x += t((k.w - y[0]) * g.yx); k.y += t((k.h - y[1]) * g.yy); k.w = y[0]; k.h = y[1]; }
    // Saydamlığı 0 olan renk hiç çizilmez; yalnız yazıda Minecraft onu tam görünür sayar.
    k.gorunur = k.w > 0 && k.h > 0 && (g.tur === 'text' || !!(g.renk >>> 24) || g.tur === 'gradient' && !!(g.renk2 >>> 24));
    return k;
  }

  Istemci.sekilYeri = sekilYeri; Istemci.gez = gez; Istemci.ilkVeri = ilkVeri; Istemci.yaziGen = yaziGen; Istemci.satirlar = satirlar; Istemci.renkle = renkle; Istemci.TUS = TUS; Istemci.OGE = OGE; Istemci.SATIR = SATIR;
  return Istemci;
});
