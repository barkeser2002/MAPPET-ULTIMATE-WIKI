/* Mappet Bootcamp: boss arenası derslerinin (122 ile 125) ekleri.

     ortam: { "oyuncular": [{ "ad": "Ece", "x": 2.5, "z": 1.5, "elde": "iron_sword", "savasci": { "npc": "gardiyan", "ara": 14, "kacar": true } }],
              "taze": true }     panelde bir script değişince dünya baştan kurulur (isci.js): yarım kalan savaş yeni kodu denemeyi bozmasın

   savasci: o NPC 14 bloktan yakındaysa yanına yürür, "ara" tickte bir elindekiyle vurur, "kacar" ise kırmızı çemberden çıkar.
   Yanındaki "npc" listesi de olabilir. Düğmeler arena-ekran.js içindedir.

   giveItem: çanta dolunca sığmayan kısım oyuncunun ayağının dibine düşer (ScriptEntity.giveItem, dropIfInventoryFull). */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./taklit.js'), require('./uretim.js'), require('./denetim.js'), require('./savas.js'));
  else kok.Arena = kur(kok.Taklit, kok.Sistem, kok.Denetim);
})(typeof self !== 'undefined' ? self : this, function (T, Sistem, Denetim) {
  'use strict';

  var A = T.arac, P = A.Oyuncu, O = T.Ortam.prototype, De = Denetim.Deneme.prototype, KIRMIZI = 'reddust', OMUR = 9;

  // ---- Yerdeki çemberler: parçacık yayıldığı sırayla okunur, yan yana düşen noktalar bir çemberdir ----

  /** [[x, z, tick], ...] -> [{ x, z, r, n, tick }] */
  function cemberler(l) {
    var grup = [], g = null, son = null;
    function ara(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
    // Halka kapandıysa (son nokta ilkinin yanında) sıradaki nokta yeni bir çemberin başıdır.
    function kapandi(g) { return g.length > 4 && ara(g[0], g[g.length - 1]) <= ara(g[0], g[1]) * 1.2; }
    l.forEach(function (p) {
      if (!g || p[2] !== son[2] || ara(p, son) > 2.2 || kapandi(g)) { g = []; grup.push(g); }
      g.push(p); son = p;
    });
    return grup.filter(function (g) { return g.length > 4; }).map(function (g) {
      var x = 0, z = 0, r = 0;
      g.forEach(function (p) { x += p[0] / g.length; z += p[1] / g.length; });
      g.forEach(function (p) { r += Math.hypot(p[0] - x, p[1] - z) / g.length; });
      return { x: x, z: z, r: r, n: g.length, tick: g[0][2] };
    });
  }
  var eskiYay = O.yay;
  O.yay = function (e) { eskiYay.call(this, e); if (e.t === 'parcacik' && e.ad === KIRMIZI && this.kirmizi) { this.kirmizi.push([e.x, e.z, e.tick]); this.kirmiziTick = -1; } };
  /** Şu an yerde duran çemberler. */
  function tehlike(o) {
    if (o.kirmiziTick === o.tick) return o.tehlike_;
    o.kirmizi = o.kirmizi.filter(function (p) { return p[2] >= o.tick - OMUR; }); o.kirmiziTick = o.tick;
    return o.tehlike_ = cemberler(o.kirmizi);
  }

  // ---- Yanındaki savaşçılar ----

  function adim(o, h, x, z, hiz) {
    var dx = x - h.x, dz = z - h.z, u = Math.hypot(dx, dz) || 1, a = Math.min(hiz, u), nx = h.x + dx / u * a, nz = h.z + dz / u * a;
    if (o.blokAl(Math.floor(nx), Math.floor(h.y + 0.1), Math.floor(nz)).hasCollision()) return;
    h.x = nx; h.z = nz; h.yaw = Math.atan2(-dx, dz) * 180 / Math.PI; o.kirli = true;
  }
  /** Çemberin dışında, arada duvar olmayan en kestirme nokta. */
  function kacis(o, h, c) {
    var yon = Math.hypot(h.x - c.x, h.z - c.z) > 0.05 ? Math.atan2(h.x - c.x, h.z - c.z) : 2.4, ac = [0, 0.6, -0.6, 1.2, -1.2, 1.8, -1.8, 2.5, -2.5, Math.PI];
    for (var i = 0; i < ac.length; i++) {
      var x = c.x + Math.sin(yon + ac[i]) * (c.r + 1.2), z = c.z + Math.cos(yon + ac[i]) * (c.r + 1.2), n = Math.ceil(Math.hypot(x - h.x, z - h.z) * 2) || 1, bos = true;
      for (var j = 1; bos && j <= n; j++) bos = !o.blokAl(Math.floor(h.x + (x - h.x) * j / n), Math.floor(h.y + 0.1), Math.floor(h.z + (z - h.z) * j / n)).hasCollision();
      if (bos) return [x, z];
    }
    return [c.x, c.z];
  }
  function savas(o, p, sira) {
    var h = p._, s = h.savasci, idler = [].concat(s.npc), en = null, u = 14, k = null, r;
    o.varliklar.forEach(function (v) { var m = Math.hypot(v._.x - h.x, v._.z - h.z); if (v._.hal && !v._.oldu_ && idler.indexOf(v._.npc) >= 0 && m < u) { en = v; u = m; } });
    if (s.bekler_ > 0) s.bekler_--;
    if (!en) return;
    if (s.kacar) tehlike(o).forEach(function (c) { if (Math.hypot(c.x - h.x, c.z - h.z) < c.r + 0.5) k = c; });
    if (k) {
      // Bir kez karar verir, o çember bitene kadar o yana koşar.
      if (!s.yon_ || o.tick - s.yon_.tick > 40 || Math.hypot(s.yon_.c.x - k.x, s.yon_.c.z - k.z) > 0.5) s.yon_ = { c: k, tick: o.tick, yer: kacis(o, h, k) };
      adim(o, h, s.yon_.yer[0], s.yon_.yer[1], 0.2806);
      return;
    }
    // Herkes ayrı bir yanda durur, üst üste binmezler.
    r = (sira % 2 ? 1 : -1) * (1.25 + Math.floor(sira / 2) * 0.55); var hx = en._.x + Math.sin(r) * 2, hz = en._.z + Math.cos(r) * 2;
    if (Math.hypot(hx - h.x, hz - h.z) > 0.5) adim(o, h, hx, hz, 0.2158);
    if (u > 3) return;
    h.yaw = Math.atan2(-(en._.x - h.x), en._.z - h.z) * 180 / Math.PI;
    if (!s.bekler_) { s.bekler_ = s.ara || 14; o.yay({ t: 'kol', kim: h.uuid }); o.elleVur(en, p); }
  }
  Sistem.TIK.push(function () { var o = this.o; o.oyuncular.forEach(function (p, i) { if (p._.savasci && p._.can > 0) savas(o, p, i); }); });

  T.KUR.push(function (o) {
    o.kirmizi = []; o.kirmiziTick = -1;
    o.oyuncular.forEach(function (p) { if (p !== o.ben && typeof p._.elde === 'string') { p._.env._.y[0] = T.esya(p._.elde, 1); delete p._.elde; } if (p._.savasci) p._.savasci = Object.assign({}, p._.savasci); });
  });

  // ---- Çantaya sığmayan yere düşer ----

  var eskiVer = P.giveItem;
  P.giveItem = function (e, ses, dusur) {
    if (!e || e.isEmpty()) return eskiVer.call(this, e);
    var y = this._.env._.y, id = e._.id, yer = 0, i;
    for (i = 0; i < 36; i++) yer += !y[i] ? 64 : y[i].equals(e) ? Math.max(0, 64 - y[i]._.n) : 0;
    eskiVer.call(this, e);
    if (e._.n > yer && dusur !== false && this._.kip !== 1) {
      var o = this._.o, v = o.varlikEkle('item', this._.x, this._.y + 0.2, this._.z);
      v._.esya = T.esya(id, e._.n - yer); v._.dusen = o.tick;
      o.yay({ t: 'yeredustu', kim: this._.uuid, id: id, n: e._.n - yer });
    }
  };

  // ---- Ekrandan gelen işler ----

  /** Başka bir oyuncu n. tetikleyici bloğuna sağ tıklar. */
  function kapi(o, ad, n) {
    var p = o.sunucu.getPlayer(ad), s = o.sistem, b = s && (s.k.blocks || [])[n || 0];
    if (!p || !b) return null;
    return s.tetik(b.sag, s.baglam(p, null, { x: b.x, y: b.y, z: b.z }), 'blocks/' + (n || 0) + '/sag');
  }
  function doldur(p, id) { var y = p._.env._.y, i; for (i = 0; i < 36; i++) if (!y[i] || y[i].isEmpty()) y[i] = T.esya(id || 'cobblestone', 64); p._.o.kirli = true; }
  function bosalt(p, i) { var y = p._.env._.y; if (i === undefined) for (i = 35; i > 0 && (!y[i] || y[i].isEmpty()); i--); y[i] = null; p._.o.kirli = true; }
  T.EK.arena = function (o, i) {
    var b = o.ben._, v, c, u;
    if (i.is === 'isinla') { b.x = i.x; b.z = i.z; b.y = 64; b.vx = b.vz = 0; o.rota = null; o.kirli = true; return; }
    if (i.is === 'doldur') { doldur(o.ben); o.yay({ t: 'sistem', yazi: 'Çantan ağzına kadar taş doldu' }); return; }
    if (i.is === 'bosalt') { bosalt(o.ben); o.yay({ t: 'sistem', yazi: 'Çantanda bir göz açıldı' }); return; }
    if (i.is === 'kapi') { if (!kapi(o, i.kim, i.n)) o.yay({ t: 'sistem', yazi: i.kim + ' oyunda değil' }); return; }
    if (i.is === 'dovus') {
      v = o.varliklar.filter(function (x) { return x._.hal && !x._.oldu_ && [].concat(i.npc).indexOf(x._.npc) >= 0; }).map(function (x) { return [Math.hypot(x._.x - b.x, x._.z - b.z), x]; }).sort(function (x, y) { return x[0] - y[0]; })[0];
      if (!v) { if (!(o.tick - o.yokTick < 60)) { o.yokTick = o.tick; o.yay({ t: 'sistem', yazi: 'Vurulacak kimse yok' }); } return; }
      u = v[0]; v = v[1];
      if (u > 3.2) { o.rotaKur(v._.x + (b.x - v._.x) / u * 2, v._.z + (b.z - v._.z) / u * 2); return; }
      b.yaw = Math.atan2(-(v._.x - b.x), v._.z - b.z) * 180 / Math.PI;
      o.yay({ t: 'kol', kim: b.uuid }); o.elleVur(v, o.ben); o.kirli = true;
    } else if (i.is === 'kac') {
      c = tehlike(o).filter(function (c) { return Math.hypot(c.x - b.x, c.z - b.z) < c.r + 0.6; })[0];
      if (!c) { o.yay({ t: 'sistem', yazi: 'Çemberin içinde değilsin' }); return; }
      u = kacis(o, b, c);
      o.rotaKur(u[0], u[1]);
    }
  };

  // ---- Denetim ----

  /** Kırmızı tozla çizilen çemberler: [{ x, z, r, n, tick }]; hep aynı yere yeniden çizilen bir kez sayılmaz, her çizim ayrı satırdır. */
  De.cemberler = function () { return cemberler(this.iz(KIRMIZI).map(function (p) { return [p[0], p[2], p[3]]; })); };
  /** Başka bir oyuncu olarak n. tetikleyici bloğuna sağ tıklar: d.kapi("Ece") */
  De.kapi = function (ad, n) { kapi(this.ortam, ad, n); var h = this.olay('scripthatasi')[0]; if (h) this.is({ tur: 'yok' }); };
  /** Çantayı ağzına kadar doldurur. */
  De.doldurCanta = function (kim, id) { doldur(this._kim(kim), id); };
  /** Çantanın bir gözünü boşaltır; göz verilmezse sondan ilk dolu göz: d.gozBosalt("Ece", 20) */
  De.gozBosalt = function (kim, i) { bosalt(this._kim(kim), i); };
  De._kim = function (kim) { return typeof kim === 'string' ? this.kisi(kim) : kim || this.oyuncu; };
  /** Herhangi bir oyuncunun üstündeki eşya: d.esyasi("Ece", "gold_ingot") */
  De.esyasi = function (kim, id) { var y = this._kim(kim)._.env._.y; return y.reduce(function (n, e) { return n + (e && e._.id === id ? e._.n : 0); }, 0); };
  /** Yere düşmüş eşya sayısı. */
  De.yerde = function (id) { return this.ortam.varliklar.reduce(function (n, v) { return n + (v._.tur === 'item' && v._.esya && v._.esya._.id === id ? v._.esya._.n : 0); }, 0); };

  /** "taze" ortamda panelde script kaydedilince (isci.js): yeni dünyadaki oyuncu eskisinin baktığı yerde durur. */
  function tazele(o, h) {
    ['x', 'y', 'z', 'yaw', 'pitch'].forEach(function (k) { o.ben._[k] = h[k]; });
    o.kirli = true;
    o.yay({ t: 'sistem', yazi: 'Dünya yeni kodla baştan kuruldu.' });
  }

  return { cemberler: cemberler, tehlike: tehlike, tazele: tazele };
});
