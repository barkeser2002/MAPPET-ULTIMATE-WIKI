/* Mappet Bootcamp: createUI, bileşenler ve pencerenin sunucudaki yarısı (IMappetUIContext).

   Bileşenlerin verisi düz nesnedir (b._.n); açılırken bir kopyası oyuncunun ekranına gider. Handler
   içinde değişen özellikler, yalnız id'si olan bileşenlerde, handler bitince ya da sendToPlayer ile
   gider. Oyuncunun ekranındaki yarı uiistemci.js, çizimi uiciz.js'tir.

   Denetimlere d.arayuz, d.tikla, d.doldur, d.sec, d.tus... yöntemlerini de bu dosya ekler (OKU.md).
   Hem Web Worker'da hem Node'da çalışır; kap.js'ten sonra yüklenir. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./taklit.js'), require('./denetim.js'), require('./uiistemci.js'));
  else kur(kok.Taklit, kok.Denetim, kok.UIIstemci);
})(typeof self !== 'undefined' ? self : this, function (T, Denetim, Istemci) {
  'use strict';

  var A = T.arac, sinif = A.sinif, yeni = A.yeni, sayi = A.sayi, hataAt = A.hataAt, JavaListe = A.JavaListe, gez = Istemci.gez;
  var Bilesik = Object.getPrototypeOf(new T.Ortam({}).mappet.createCompound());
  function tam(x, ad) { return Math.trunc(sayi(x, ad)) + 0; }
  function yazi(s) { return s === undefined || s === null ? '' : String(s); }
  function evet(v) { return !!v; }
  function arasi(v, a, b) { return isNaN(v) || v < a ? a : Math.min(v, b); }

  // ---- Bileşenler ----

  /** Özelliği değiştirir ve oyuncuya gidecekler arasına yazar. */
  function koy(b, k, v) { b._.n[k] = v; b._.degisen[k] = 1; return b; }
  function alan(k, cevir, ad) { return function (v) { return koy(this, k, cevir ? cevir(v, ad || k) : v); }; }
  /** Yalnız pencere açılırken okunan ayar: sonradan değişse de ekrana gitmez. */
  function kurma(k, cevir) { return function (v) { this._.n[k] = cevir ? cevir(v, k) : v; return this; }; }
  function uzunluk(k, oran) {
    return function (v, o) {
      var u = Object.assign({}, this._.n[k]);
      u.r = oran ? sayi(v, 'r' + k) : 0; u.o = oran ? (o === undefined ? 0 : tam(o, 'r' + k)) : tam(v, k);
      return koy(this, k, u);
    };
  }
  function capa(k) { return function (v) { return koy(this, k, Object.assign({}, this._.n[k], { a: sayi(v, 'anchor') })); }; }
  function kenar() { var l = arguments; return function (v) { var m = this._.n.m.slice(); v = tam(v, 'margin'); for (var i = 0; i < l.length; i++) m[l[i]] = v; return koy(this, 'm', m); }; }
  function hareket(s) { return yazi(s).trim().toLowerCase(); }

  var Bilesen = sinif('UIComponent', {
    id: function (v) { this._.n.id = yazi(v); return this; },
    tooltip: function (s, yon) { koy(this, 'ipYon', yon === undefined ? 0 : tam(yon, 'tooltip')); return koy(this, 'ipucu', yazi(s)); },
    visible: alan('gorunur', evet), enabled: alan('acik', evet), updateDelay: alan('gecikme', tam, 'updateDelay'),
    margin: kenar(0, 1, 2, 3), marginTop: kenar(0), marginBottom: kenar(1), marginLeft: kenar(2), marginRight: kenar(3),
    x: uzunluk('x'), y: uzunluk('y'), w: uzunluk('w'), h: uzunluk('h'), rx: uzunluk('x', true), ry: uzunluk('y', true), rw: uzunluk('w', true), rh: uzunluk('h', true),
    xy: function (x, y) { return this.x(x).y(y); }, rxy: function (x, y) { return this.rx(x).ry(y); }, wh: function (w, h) { return this.w(w).h(h); }, rwh: function (w, h) { return this.rw(w).rh(h); },
    anchor: function (x, y) { return this.anchorX(x).anchorY(y === undefined ? x : y); }, anchorX: capa('x'), anchorY: capa('y'),
    keybind: function (kod, eylem, ad, ctrl, shift, alt) { return koy(this, 'tuslar', (this._.n.tuslar || []).concat([{ kod: tam(kod, 'keybind'), eylem: yazi(eylem), ad: yazi(ad), ctrl: !!ctrl, shift: !!shift, alt: !!alt }])); },
    context: function (simge, eylem, ad, renk) { return koy(this, 'menu', (this._.n.menu || []).concat([{ simge: yazi(simge), eylem: yazi(eylem), ad: yazi(ad), renk: renk || 0 }])); },
    bind: function (yer, hedef) {
      var b = Object.assign({}, this._.n.bag); yer = yazi(yer).trim(); hedef = yazi(hedef).trim();
      if (!yer) return this;
      if (hedef) b[yer] = hedef; else delete b[yer];
      return koy(this, 'bag', b);
    },
    clearBindings: function () { return koy(this, 'bag', {}); },
    animate: function (ad, sure, gecikme, tekrar) { var e = this._.n.can || { sure: 240, gecikme: 0, tekrar: false }; return koy(this, 'can', { ad: hareket(ad), sure: sure === undefined ? e.sure : Math.max(0, tam(sure, 'animate')), gecikme: gecikme === undefined ? e.gecikme : Math.max(0, tam(gecikme, 'animate')), tekrar: tekrar === undefined ? e.tekrar : !!tekrar }); },
    hover: alan('ustCan', hareket), click: alan('basCan', hareket)
  });
  var Yazili = sinif('UILabelBaseComponent', {
    label: alan('yazi', yazi),
    color: function (r, golge) { koy(this, 'golge', golge === undefined ? true : !!golge); return koy(this, 'renk', tam(r, 'color')); },
    textShadow: alan('golge', evet), resetColor: function () { koy(this, 'golge', true); return koy(this, 'renk', null); }, hasBackground: alan('zeminli', evet)
  }, Bilesen);
  var Ebeveyn = sinif('UIParentComponent', {}, Bilesen);
  var zeminsiz = function () { this._.n.zeminli = false; return this; };
  function metinler(a) {
    var l = a.length === 1 && a[0] && typeof a[0] === 'object' ? (a[0]._d || a[0]) : a;
    return Array.prototype.map.call(l, yazi);
  }
  function kay(tur) { return function (v) { this._.n.kayNo = (this._.n.kayNo || 0) + 1; return koy(this, 'kay', { nereye: tur || Math.max(0, tam(v, 'scrollTo')), no: this._.n.kayNo }); }; }

  var SINIF = {
    button: sinif('UIButtonComponent', { background: alan('zemin', tam, 'background'), noBackground: zeminsiz }, Yazili),
    icon: sinif('UIIconButtonComponent', { icon: alan('simge', yazi) }, Bilesen),
    label: sinif('UILabelComponent', { background: alan('zemin', tam, 'background'), labelAnchor: function (x, y) { koy(this, 'yy', sayi(y === undefined ? x : y, 'labelAnchor')); return koy(this, 'yx', sayi(x, 'labelAnchor')); } }, Yazili),
    text: sinif('UITextComponent', { textAnchor: kurma('yx', sayi) }, Yazili),
    textbox: sinif('UITextboxComponent', { maxLength: alan('enCok', tam, 'maxLength'), noBackground: zeminsiz }, Yazili),
    textarea: sinif('UITextareaComponent', { noBackground: zeminsiz }, Yazili),
    toggle: sinif('UIToggleComponent', { state: alan('durum', evet) }, Yazili),
    trackpad: sinif('UITrackpadComponent', {
      value: alan('deger', sayi, 'value'), min: alan('alt', sayi, 'min'), max: alan('ust', sayi, 'max'), integer: function (v) { return koy(this, 'tam', v === undefined ? true : !!v); },
      limit: function (a, b, t) { koy(this, 'alt', sayi(a, 'limit')); koy(this, 'ust', sayi(b, 'limit')); return t === undefined ? this : koy(this, 'tam', !!t); },
      amplitudes: function (n, az, cok) { n = sayi(n, 'amplitudes'); return koy(this, 'genlik', [n, az === undefined ? n / 5 : sayi(az, 'amplitudes'), cok === undefined ? n * 5 : sayi(cok, 'amplitudes')]); }, increment: alan('adim', sayi, 'increment')
    }, Bilesen),
    list: sinif('UIStringListComponent', {
      values: function () { return koy(this, 'liste', metinler(arguments)); }, setValues: function (l) { return koy(this, 'liste', metinler([l])); }, getValues: function () { return new JavaListe(this._.n.liste); },
      selected: alan('secili', tam, 'selected'), background: function (r) { return koy(this, 'zemin', r === undefined ? 0x88000000 | 0 : tam(r, 'background')); }, scrollTo: kay(), scrollToEnd: kay('son')
    }, Bilesen),
    item: sinif('UIStackComponent', { stack: function (e) { return koy(this, 'esya', esyaYaz(e)); } }, Bilesen),
    morph: sinif('UIMorphComponent', {
      morph: function (m) { return koy(this, 'morph', morphYaz(m)); }, editing: function (v) { return koy(this, 'duzen', v === undefined ? true : !!v); },
      position: function (x, y, z) { return koy(this, 'konum', [sayi(x, 'position'), sayi(y, 'position'), sayi(z, 'position')]); }, rotation: function (p, y) { return koy(this, 'donus', [sayi(p, 'rotation'), sayi(y, 'rotation')]); },
      distance: alan('uzak', sayi, 'distance'), fov: alan('fov', sayi, 'fov')
    }, Bilesen),
    click: sinif('UIClickComponent', {}, Bilesen),
    progress: sinif('UIProgressComponent', { value: alan('oran', function (v) { return arasi(sayi(v, 'value'), 0, 1); }), barColor: alan('cubuk', tam, 'barColor'), trackColor: alan('yol', tam, 'trackColor'), vertical: alan('dikey', evet), smooth: alan('yumusak', evet) }, Yazili),
    sound: sinif('UISoundComponent', {
      sound: alan('ses', function (s) { return yazi(s).trim(); }), volume: alan('guc', function (v) { return arasi(sayi(v, 'volume'), 0, 1); }), pitch: alan('perde', function (v) { return arasi(sayi(v, 'pitch'), 0.5, 2); }), loop: alan('dongu', evet), category: alan('kategori', yazi),
      play: function () { return koy(this, 'calsin', true); }, stop: function () { return koy(this, 'calsin', false); }
    }, Bilesen),
    layout: sinif('UILayoutComponent', {
      scroll: function () { this._.n.kaydir = true; return this; }, scrollSize: alan('boyu', tam, 'scrollSize'), horizontal: function () { this._.n.yatay = true; return this; },
      width: kurma('gen', tam), items: kurma('adet', tam), scrollTo: kay(), scrollToEnd: kay('son')
    }, Ebeveyn)
  };

  /** Eşyanın ekrana giden hali. Mappet eşyayı kopyalar: sonradan değişen eşya pencereyi değiştirmez. */
  function esyaYaz(e) {
    if (!e || !e._ || e.isEmpty()) return null;
    var y = { id: e._.id, n: e._.n, meta: e._.meta || 0 }, ad = e.getDisplayName(), s = e._.tag && JSON.stringify(e._.tag);
    if (s && /"Name"/.test(s)) y.ad = ad;
    return y;
  }
  function morphYaz(m) { return m && m._ && m._.n ? { metin: T.morphYaz(m._.n), gor: T.gorunus(m._.n) } : null; }      // morph nesnesi: gorunum.js

  // ---- Çizim: grafik bileşeninin içine sırayla konan şekiller ----

  function sekilOlcu(k, oran) { return function (v, o) { var g = this._.g; g['r' + k] = oran ? sayi(v, 'r' + k) : 0; g[k] = oran ? (o === undefined ? 0 : tam(o, 'r' + k)) : tam(v, k); return this; }; }
  function sekilAlan(k) { return function (v) { this._.g[k] = sayi(v, 'anchor'); return this; }; }
  var Sekil = sinif('Graphic', {
    x: sekilOlcu('x'), y: sekilOlcu('y'), w: sekilOlcu('w'), h: sekilOlcu('h'), rx: sekilOlcu('x', true), ry: sekilOlcu('y', true), rw: sekilOlcu('w', true), rh: sekilOlcu('h', true),
    xy: function (x, y) { return this.x(x).y(y); }, rxy: function (x, y) { return this.rx(x).ry(y); }, wh: function (w, h) { return this.w(w).h(h); }, rwh: function (w, h) { return this.rw(w).rh(h); },
    // Tek sayılı anchor yalnız yatayı değiştirir: Mappet'teki hali böyledir.
    anchor: function (x, y) { this.anchorX(x); return y === undefined ? this : this.anchorY(y); }, anchorX: sekilAlan('ax'), anchorY: sekilAlan('ay'), hoverOnly: function () { this._.g.ustunde = true; return this; }
  });
  function sekil(c, tur, r, ek) {
    var g = Object.assign({ tur: tur, x: 0, y: 0, w: 0, h: 0, rx: 0, ry: 0, rw: 0, rh: 0, ax: 0, ay: 0 }, ek);
    if (r) { g.x = tam(r[0], tur); g.y = tam(r[1], tur); g.w = tam(r[2], tur); g.h = tam(r[3], tur); }      // ölçü verilmezse 0 x 0 kalır: Mappet'te de .wh ya da .rwh ister
    c._.n.cizim.push(g); c._.degisen.cizim = 1;
    return yeni(Sekil, { g: g });
  }
  function dortlu(a, n) { return a.length >= n ? [Array.prototype.slice.call(a, 0, 4), Array.prototype.slice.call(a, 4)] : [null, Array.prototype.slice.call(a)]; }
  SINIF.graphics = sinif('UIGraphicsComponent', {
    removeAll: function () { this._.n.cizim = []; this._.degisen.cizim = 1; return this; },
    rect: function () { var a = dortlu(arguments, 5); return sekil(this, 'rect', a[0], { renk: tam(a[1][0], 'rect') }); },
    gradient: function () { var a = dortlu(arguments, 6); return sekil(this, 'gradient', a[0], { renk: tam(a[1][0], 'gradient'), renk2: tam(a[1][1], 'gradient'), yatay: !!a[1][2] }); },
    image: function (resim) {
      var a = Array.prototype.slice.call(arguments, 1), yer = a.length >= 4 ? a.slice(0, 4) : null, k = yer ? a.slice(4) : a;
      return sekil(this, 'image', yer, { resim: yazi(resim), tw: k.length > 1 ? tam(k[0], 'image') : tam(a[2], 'image'), th: k.length > 1 ? tam(k[1], 'image') : tam(a[3], 'image'), renk: k[2] === undefined ? -1 : tam(k[2], 'image') });
    },
    text: function (s, x, y) {
      var a = arguments, uzun = a.length > 6, k = uzun ? 5 : 3;
      return sekil(this, 'text', [x, y, uzun ? a[3] : 0, uzun ? a[4] : 0], { yazi: yazi(s), renk: tam(a[k], 'text'), yx: a[k + 1] === undefined ? 0 : sayi(a[k + 1], 'text'), yy: a[k + 2] === undefined ? 0 : sayi(a[k + 2], 'text') });
    },
    icon: function (ad, x, y, renk, ax, ay) { return sekil(this, 'icon', [x, y, 0, 0], { simge: yazi(ad), renk: tam(renk, 'icon'), yx: ax || 0, yy: ay || 0 }); },
    shadow: function () { var a = dortlu(arguments, 7); return sekil(this, 'shadow', a[0], { renk: tam(a[1][0], 'shadow'), renk2: tam(a[1][1], 'shadow'), yay: tam(a[1][2], 'shadow') }); }
  }, Bilesen);

  // ---- Kurucu ----

  var GECIKEN = { textbox: 200, textarea: 200, trackpad: 200, item: 200, morph: 200 };
  function bilesen(o, tur, ek) {
    var n = Object.assign({ no: o.sayac++, tur: tur, id: '', ipucu: '', ipYon: 0, gorunur: true, acik: true, m: [0, 0, 0, 0], x: { r: 0, o: 0, a: 0 }, y: { r: 0, o: 0, a: 0 }, w: { r: 0, o: 0 }, h: { r: 0, o: 0 }, gecikme: GECIKEN[tur] || 0, surum: 0, sur: {} }, ek);
    return yeni(SINIF[tur], { o: o, n: n, degisen: {}, ic: [] });
  }
  function ekle(k, b) { k._.simdi._.ic.push(b); k._.simdi._.n.ic.push(b._.n); return b; }
  function yapan(tur, ek) { return function () { return ekle(this, bilesen(this._.o, tur, ek ? ek.apply(null, arguments) : {})); }; }
  function kutu(yon) {
    return function (aralik, dolgu) {
      if (yon && arguments.length === 0) hataAt('Can not find applicable method for no arguments', (yon === 'sutun' ? 'column' : yon === 'satir' ? 'row' : 'grid') + ' aradaki boşluğu ister: column(5) gibi.');
      var b = ekle(this, bilesen(this._.o, 'layout', { yon: yon, aralik: yon ? tam(aralik, 'margin') : 0, dolgu: dolgu === undefined ? 0 : tam(dolgu, 'padding'), ic: [], adet: 2, gen: 0, kaydir: false, yatay: false, boyu: 0 }));
      return yeni(Kurucu, { o: this._.o, ui: this._.ui, simdi: b });
    };
  }
  function etiketli(s) { return { yazi: yazi(s), renk: null, golge: true, zeminli: true }; }
  var YAP = {
    graphics: yapan('graphics', function () { return { cizim: [] }; }), button: yapan('button', etiketli), icon: yapan('icon', function (s) { return { simge: yazi(s) }; }),
    label: yapan('label', function (s) { return Object.assign(etiketli(s), { yx: 0, yy: 0 }); }), text: yapan('text', function (s) { return Object.assign(etiketli(s), { yx: 0 }); }),
    textbox: yapan('textbox', function (s, n) { return Object.assign(etiketli(s), { enCok: n === undefined ? 32 : tam(n, 'textbox') }); }), textarea: yapan('textarea', etiketli),
    toggle: yapan('toggle', function (s, d) { return Object.assign(etiketli(s), { durum: !!d }); }),
    trackpad: yapan('trackpad', function (v) { return { deger: v === undefined ? 0 : sayi(v, 'trackpad'), alt: null, ust: null, tam: false, genlik: [0.25, 0.05, 1], adim: 1 }; }),
    stringList: yapan('list', function (l, i) { return { liste: metinler([l]), secili: i === undefined ? -1 : tam(i, 'stringList') }; }),
    item: yapan('item', function (e) { return { esya: esyaYaz(e) }; }), morph: yapan('morph', function (m, d) { return { morph: morphYaz(m), duzen: !!d, uzak: 2, fov: 70 }; }), click: yapan('click'),
    progress: yapan('progress', function (v) { return Object.assign(etiketli(''), { oran: v === undefined ? 0 : arasi(sayi(v, 'progress'), 0, 1), cubuk: null, yol: 0x88000000 | 0, dikey: false, yumusak: true }); }),
    sound: yapan('sound', function (s) { return { ses: yazi(s).trim(), guc: 1, perde: 1, dongu: false, calsin: true, kategori: 'master' }; })
  };
  var Kurucu = sinif('IMappetUIBuilder', Object.assign({
    getCurrent: function () { return this._.simdi; },
    background: function () { this._.ui.arka = true; return this; }, notClosable: function () { this._.ui.kapanir = false; return this; }, closable: function (v) { this._.ui.kapanir = !!v; return this; }, paused: function (v) { this._.ui.durur = !!v; return this; },
    transition: function (ad, sure) { this._.ui.gecis = { ad: hareket(ad), sure: sure === undefined ? 240 : Math.max(0, tam(sure, 'transition')) }; return this; },
    bindProp: function (hedef, oz, kalip) { this._.ui.kurallar.push({ hedef: yazi(hedef).trim(), ozellik: hareket(oz), kalip: yazi(kalip) }); return this; },
    create: function (ad) { ad = yazi(ad).replace(/^mappet[.:]/, ''); return YAP[ad] && ad !== 'layout' ? YAP[ad].call(this) : null; },
    layout: kutu(''), column: kutu('sutun'), row: kutu('satir'), grid: kutu('izgara')
  }, YAP));

  A.Fabrika.createUI = function (a, b) {
    var o = this._.o, f = arguments.length === 2 ? { fonksiyon: yazi(b), script: a && a._ && a.getScript ? a.getScript() : yazi(a) } : { fonksiyon: '', script: '' };
    var kok = bilesen(o, 'layout', { yon: '', aralik: 0, dolgu: 0, ic: [], adet: 2, gen: 0, kaydir: false, yatay: false, boyu: 0 });
    var ui = Object.assign(f, { arka: false, kapanir: true, gecis: null, kurallar: [], kok: kok });
    return yeni(Kurucu, { o: o, ui: ui, simdi: kok });
  };

  // ---- Bağlam: açık pencerenin sunucudaki kaydı ----

  function gezB(b, f) { b._.ic.forEach(function (c) { f(c); gezB(c, f); }); }
  var Baglam = sinif('IMappetUIContext', {
    getData: function () { return yeni(Bilesik, this._.veri); },
    isClosed: function () { return this._.kapali; }, getLast: function () { return this._.son; }, getHotkey: function () { return this._.tus; }, getContext: function () { return this._.menu; },
    get: function (id) { var s = null; id = String(id); gezB(this._.ui.kok, function (b) { if (!s && b._.n.id === id) s = b; }); return s; },
    sendToPlayer: function () { yolla(this); },
    notify: function (s, renk, ms) {
      if (this._.kapali || !yazi(s)) return;
      this._.bildirim.push({ no: this._.o.sayac++, yazi: yazi(s), renk: renk === undefined || renk === null ? null : tam(renk, 'notify'), ms: arasi(ms === undefined ? 3000 : sayi(ms, 'notify'), 500, 30000) });
      this._.bildirim = this._.bildirim.slice(-8); this._.o.kirli = true;
    }
  });
  /** Değişenleri oyuncunun ekranına geçirir. id'si olmayan bileşenin değişikliği hiç gitmez. */
  function yolla(c) {
    var ekran = {}, giden = false;
    gez(c._.ekran.kok, function (n) { ekran[n.no] = n; });
    gezB(c._.ui.kok, function (b) {
      var n = b._.n, e = ekran[n.no];
      if (e && n.id) for (var k in b._.degisen) { e[k] = JSON.parse(JSON.stringify(n[k])); e.sur[k] = (e.sur[k] || 0) + 1; e.surum++; giden = true; if (n.tur === 'sound' && /^(ses|dongu|kategori|calsin)$/.test(k)) c._.sesCal = n; }
      b._.degisen = {};
    });
    if (giden) c._.ekran.giden = (c._.ekran.giden || 0) + 1;      // boş güncelleme pakete dönüşmez
    if (c._.sesCal) { sesCal(c, c._.sesCal); c._.sesCal = null; }
    c._.o.kirli = true;
  }
  function sesCal(c, n) { if (n.calsin && n.guc > 0 && /^([a-z0-9_.-]+:)?[a-z0-9_./-]+$/.test(n.ses)) c._.o.yay({ t: 'ses', kim: c._.p._.uuid, ad: T.kisa(n.ses), perde: n.perde, pencere: true }); }
  function temizle(ui) { gezB(ui.kok, function (b) { b._.degisen = {}; }); }

  /** Paketteki değer NBT olur: kesirli sayı işareti düşer, eşya bileşik olur. */
  function nbt(v) {
    if (Array.isArray(v)) return v.map(nbt);
    if (!v || typeof v !== 'object') return v;
    if (v.$ondalik !== undefined) return v.$ondalik;
    var y = { d: {} }; for (var k in v) y.d[k] = nbt(v[k]);
    return y;
  }

  Object.assign(A.Oyuncu, {
    openUI: function (k, ilkVeri) {
      var h = this._, ilkMi = !h.ui, c, ui;
      if (!k || !k._ || !k._.ui) hataAt('java.lang.NullPointerException', 'openUI bir arayüz ister: var ui = mappet.createUI(c, "handler"); p.openUI(ui);');
      // Açık pencere varsa önce onun handler'ı "kapandı" diye çalışır. Handler orada yeniden openUI derse hiç bitmez.
      if ((h.uiDerin = (h.uiDerin || 0) + 1) > 40) { h.uiDerin = 0; hataAt('java.lang.StackOverflowError', 'Pencere kapanırken çalışan handler yeniden openUI çağırıyor ve bu hiç bitmiyor. isClosed() içindeysen c.scheduleScript(1, ...) ile sonraki tickte aç.'); }
      if (h.ui) h.o.arayuzHaber(this, true);
      h.uiDerin--;
      ui = k._.ui;
      c = h.ui = yeni(Baglam, { o: h.o, p: this, ui: ui, veri: { d: {} }, son: '', tus: '', menu: '', kapali: false, bildirim: [], ekran: JSON.parse(JSON.stringify({ no: h.o.sayac++, arka: ui.arka, kapanir: ui.kapanir, gecis: ui.gecis, kurallar: ui.kurallar, kok: ui.kok._.n })) });
      if (ilkVeri) gez(ui.kok._.n, function (n) { var v = {}; Istemci.ilkVeri(n, v); for (var k in v) c._.veri.d[k] = nbt(v[k]); });
      temizle(ui);
      gez(ui.kok._.n, function (n) { if (n.tur === 'sound') sesCal(c, n); });
      h.o.kirli = true;
      return arguments.length > 1 ? ilkMi : undefined;
    },
    closeUI: function () { if (this._.ui) this._.o.kapanacak.push(this); },
    getUIContext: function () { return this._.ui || null; }
  });

  Object.assign(T.Ortam.prototype, {
    /** Handler'ı çalıştırır. kapandi: pencere kapandı haberi. */
    arayuzHaber: function (p, kapandi) {
      var c = p._.ui, s;
      if (kapandi) { c._.kapali = true; c._.son = ''; }
      if (!c._.ui.fonksiyon || !c._.ui.script) { temizle(c._.ui); return { hata: null, iptal: false }; }
      s = this.sistem && this.sistem.script(c._.ui.script) ? this.sistem.calistir(c._.ui.script, c._.ui.fonksiyon, this.sistem.baglam(p)) : this.tetikle(c._.ui.fonksiyon, p);      // panelde handler kendi scriptinde aranır
      if (!kapandi && !s.hata) yolla(c); else temizle(c._.ui);
      return s;
    },
    /** Oyuncunun ekranından gelen paket: { veri, son } ya da { tus } ya da { menu }. */
    arayuzVeri: function (p, i) {
      var c = p._.ui;
      if (!c) return { hata: null, iptal: false };
      for (var k in i.veri || {}) c._.veri.d[k] = nbt(i.veri[k]);
      c._.son = i.son || ''; c._.tus = i.tus || ''; c._.menu = i.menu || '';
      return this.arayuzHaber(p);
    },
    arayuzKapat: function (p) {
      if (!p._.ui) return { hata: null, iptal: false };
      var s = this.arayuzHaber(p, true);
      p._.ui = null; this.kirli = true;     // handler kapanırken yeni pencere açsa da Mappet kaydını siler
      return s;
    }
  });
  /** Başka oyuncunun ya da hileli istemcinin yolladığı paket (sayfadaki "paket" düğmeleri). Penceresi yoksa önce main çalışır. */
  T.EK.pencere = function (o, i) {
    var p = i.kim ? o.sunucu.getPlayer(i.kim) : o.ben, s = null;
    if (!p) return;
    if (o.sistem) {      // panel adımı: pencereyi açan sohbet yazısı verildiyse önce o yazılır
      if (!p._.ui && i.mesaj) o.sistem.genel('player_chat', p, null, { message: i.mesaj });
      if (!p._.ui) { o.yay({ t: 'uyari', yazi: p._.ad + ' için açık bir pencere yok; sunucu paketi yok saydı' }); return; }
    } else if (!o.script) { o.yay({ t: 'uyari', yazi: 'Önce Çalıştır\'a bas; ortada henüz script yok' }); return; }
    else if (!p._.ui) s = o.tetikle('main', p, i.mesaj ? { message: i.mesaj } : {});
    if (!(s && s.hata) && p._.ui) s = o.arayuzVeri(p, { veri: i.veri || {}, son: i.son || '' });
    if (s && s.hata) o.olayHatasi = s.hata;
  };
  T.ANLIK.push(function (o, d) { var c = o.ben._.ui; d.arayuz = c ? Object.assign({}, c._.ekran, { bildirim: c._.bildirim }) : null; });

  // ---- Denetim yöntemleri ----
  // Denetim de oyuncu gibi pencerenin istemci yarısını kullanır: gizli, boyu sıfır ya da örtülü düğmeye basılamaz.

  var D = Denetim.Deneme.prototype, Kaldi = Denetim.Kaldi, sade = Denetim.sade, duz = Denetim.duz;

  /** Oyuncunun ekranı. W, H: Minecraft pikseliyle ekran ölçüsü; 854 x 480 pencerede 427 x 240'tır. */
  D._ekran = function (kim, W, H) {
    var self = this, p = kim || this.oyuncu, c = p._.ui, i;
    if (!c || c._.kapali) return null;
    i = c._.istemci;
    if (!i) i = c._.istemci = new Istemci(c._.ekran, { saat: function () { return self.ortam.tick * 50; }, yolla: function (paket) { if (p._.ui === c) self._bak(self.ortam.arayuzVeri(p, paket)); } });
    else i.guncelle(c._.ekran);
    i.yerlestir(W || 427, H || 240);
    return i;
  };
  D._gerekli = function (kim) { var i = this._ekran(kim); if (!i) throw new Kaldi('Ekranda açık bir pencere yok. p.openUI(ui) çağrıldı mı?'); return i; };
  /** id'siyle, yoksa üstündeki yazıyla (düğme, anahtar) bulur. */
  D._bilesen = function (id, kim) {
    var i = this._gerekli(kim), l = i.liste, b = l.filter(function (a) { return a.n.id === id; })[0] || l.filter(function (a) { return /^(button|toggle)$/.test(a.n.tur) && sade(a.n.goz) === sade(id); })[0];
    if (!b) throw new Kaldi('Pencerede id\'si ya da yazısı "' + id + '" olan bir bileşen yok.');
    return { i: i, a: b, n: b.n };
  };
  D._eris = function (id, kim) { var x = this._bilesen(id, kim); this.neden = x.i.engel(x.a); return this.neden ? null : x; };

  /** Ekranda görünen: { yazilar, dugmeler, tasan, sifir, bul(id), yer(id) } ya da null. */
  D.arayuz = function (kim, W, H) {
    var i = this._ekran(kim, W, H), s;
    if (!i) return null;
    s = { yazilar: [], dugmeler: [], tasan: [], sifir: [], cizim: [], bildirim: (kim || this.oyuncu)._.ui._.bildirim.map(function (b) { return duz(Istemci.renkle(b.yazi)); }), kapanir: i.kapanir, arka: i.arka, guncelleme: (kim || this.oyuncu)._.ui._.ekran.giden || 0,
      bul: function (id) { return i.bul(id); }, liste: i.liste, noktada: function (x, y) { var a = i.noktada(x, y); return a && a.n; },
      // id'siyle ya da üstündeki yazıyla: varMi bulamazsa null döner, yer denetimi düşürür; yaziYeri yalnız yazının kendisidir
      varMi: function (id) { var a = bak(id); return a ? yeri(a) : null; },
      yer: function (id) { var a = bak(id); if (!a) throw new Kaldi('Pencerede id\'si ya da yazısı "' + id + '" olan bir bileşen yok.'); return yeri(a); },
      turden: function (tur) { return i.liste.filter(function (a) { return a.n.tur === tur && i.gorunurMu(a); }).map(yeri); },
      // kutu kaydırılarak da olsa oyuncu bu bileşenin ortasını görebilir mi? yer ya da turden'in verdiği de olur
      gorulur: function (b) {
        var a = b && b.n ? i.liste.filter(function (x) { return x.n === b.n; })[0] : bak(b), r, k, x, y;
        if (!a || a.w <= 0 || a.h <= 0 || !i.gorunurMu(a)) return false;
        i.gorunsun(a); r = i.ekranYeri(a); k = r.kirp; x = r.x + r.w / 2; y = r.y + r.h / 2;
        return x >= k[0] && y >= k[1] && x < k[2] && y < k[3];
      },
      // bu noktada en üstte görünen şekil (saydam olan sayılmaz); ustunde: fare de o noktadayken
      sekilde: function (x, y, ustunde) { return s.cizim.filter(function (g) { return g.gorunur && (ustunde || !g.ustunde) && x >= g.x && y >= g.y && x < g.x + g.w && y < g.y + g.h; }).pop() || null; },
      // üst üste binen iki bileşenin adı: "Köy ile Maden"; binen yoksa ''
      binen: function () {
        var l = i.liste.filter(function (a) { return !/^(layout|graphics|click|sound)$/.test(a.n.tur) && i.gorunurMu(a) && a.w > 0 && a.h > 0; }), j, k, a, b;
        for (j = 0; j < l.length; j++) for (k = j + 1; k < l.length; k++) { a = l[j]; b = l[k]; if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h && !kayanda(a) && !kayanda(b)) return adi(a.n) + ' ile ' + adi(b.n); }
        return '';
      },
      yaziYeri: function (id) { var r = this.yer(id), g = Istemci.yaziGen(r.n.goz || ''); return { x: r.x + (r.w - g) * (r.tur === 'button' ? 0.5 : r.n.yx || 0), y: r.y + (r.h - 9) * (r.tur === 'button' ? 0.5 : r.n.yy || 0), w: g, h: 9 }; } };
    function yeri(a) { var r = i.ekranYeri(a); return { x: r.x, y: r.y, w: r.w, h: r.h, tur: a.n.tur, n: a.n, acik: i.acikMi(a) }; }
    function adi(n) { return duz(n.goz || '') || n.id || n.tur; }
    function bak(id) { return i.liste.filter(function (a) { return a.n.id === id; })[0] || i.liste.filter(function (a) { return a.n.goz && sade(a.n.goz) === sade(id); })[0]; }
    i.liste.forEach(function (a) {
      var n = a.n, r;
      if (n.tur === 'layout' || !i.gorunurMu(a)) return;
      r = i.ekranYeri(a);
      if (n.goz) s.yazilar.push(duz(n.goz));
      if (n.tur === 'list') n.liste.forEach(function (x) { s.yazilar.push(duz(Istemci.renkle(x))); });
      if (n.tur === 'graphics') n.cizim.forEach(function (g) { var k = Istemci.sekilYeri(g, r); k.id = n.id; s.cizim.push(k); if (g.yazi && !g.ustunde) s.yazilar.push(duz(Istemci.renkle(g.yazi))); });
      if (n.tur === 'button') s.dugmeler.push({ id: n.id, yazi: duz(n.goz), acik: i.acikMi(a) });
      var ad = adi(n);
      if (n.tur !== 'sound' && (a.w <= 0 || a.h <= 0)) s.sifir.push(ad);
      else if (!a.ust || !kayanda(a)) if (r.x < 0 || r.y < 0 || r.x + r.w > i.W || r.y + r.h > i.H) s.tasan.push(ad);
    });
    return s;
  };
  /** Açık pencere; yoksa denetim "pencere açılmadı" diyerek kalır. */
  D.pencere = function (kim, W, H) { this._gerekli(kim); return this.arayuz(kim, W, H); };
  function kayanda(a) { for (var u = a.ust; u; u = u.ust) if (u.n.kaydir) return true; return false; }

  /** Düğmeye basar. Basılamıyorsa false döner ve nedenini d.neden'e yazar. */
  D.tikla = function (id, kim) {
    var x = this._eris(id, kim);
    if (!x) return false;
    if (x.n.tur === 'toggle') x.i.cevir(x.n); else if (x.n.tur === 'click') x.i.alan(x.n, x.a.w / 2, x.a.h / 2, x.a.w, x.a.h, 0); else if (/^(button|icon)$/.test(x.n.tur)) x.i.bas(x.n); else { this.neden = '"' + id + '" basılan bir bileşen değil'; return false; }
    return true;
  };
  /** Kutuya yazar, anahtarı çevirir, sayıyı değiştirir, listeden seçer ve gönderilmesini bekler. */
  D.doldur = function (id, deger, kim) { if (!this.yazBirak(id, deger, kim)) return false; var c = (kim || this.oyuncu)._.ui, i = c && c._.istemci; if (i && i.vakit !== null) i.gonder(); return true; };
  /** Yazar ama gönderilmesini beklemez: 200 ms (4 tick) dolmadan ne olacağını denemek için. */
  D.yazBirak = function (id, deger, kim) {
    var x = this._eris(id, kim), n;
    if (!x) return false;
    n = x.n;
    if (n.tur === 'textbox' || n.tur === 'textarea') x.i.yaz(n, deger);
    else if (n.tur === 'toggle') { if (n.durum !== !!deger) x.i.cevir(n); }
    else if (n.tur === 'trackpad') x.i.sayi(n, Number(deger));
    else if (n.tur === 'list') x.i.sec(n, typeof deger === 'number' ? deger : n.liste.map(function (s) { return sade(Istemci.renkle(s)); }).indexOf(sade(deger)));
    else if (n.tur === 'item') { var e = deger && T.esya(deger, 1); x.i.esyaSec(n, e && esyaYaz(e), 0); }
    else throw new Kaldi('"' + id + '" değer yazılan bir bileşen değil.');
    return true;
  };
  /** Bir noktasına tıklar: x ve y bileşenin köşesinden piksel. tus: 0 sol, 1 sağ. */
  D.noktayaTikla = function (id, x, y, tus, kim) { var b = this._eris(id, kim); if (!b) return false; b.i.alan(b.n, x, y, b.a.w, b.a.h, tus || 0); return true; };
  /** Klavye: Mappet'in kullandığı LWJGL tuş numarası. true: bir kısayola bağlıydı. */
  D.pencereTus = function (kod, ek, kim) { return this._gerekli(kim).tus(Object.assign({ kod: kod }, ek)); };
  /** Sağ tık menüsünden bir satır seçer. */
  D.menuSec = function (id, eylem, kim) { var x = this._bilesen(id, kim), m = (x.n.menu || []).filter(function (s) { return s.eylem === eylem; })[0]; if (!m) return false; x.i.menu(eylem); return true; };
  /** Hileli istemci: ekranda ne olduğuna bakmadan istediği paketi yollar. */
  D.paket = function (veri, son, kim) { this._bak(this.ortam.arayuzVeri(kim || this.oyuncu, { veri: veri, son: son })); };
  /** Oyuncu Esc'e basar. Kapatılamayan pencerede bir şey olmaz: false. */
  D.kapat = function (kim) { var p = kim || this.oyuncu; if (!p._.ui || !p._.ui._.ui.kapanir) return false; this._bak(this.ortam.arayuzKapat(p)); return true; };
  var eskiBekle = D.bekle;
  /** Zaman geçerken ekrandaki gecikmeli değerler de sırası gelince yollanır. */
  D.bekle = function (n) { for (var i = 0; i < n; i++) { eskiBekle.call(this, 1); this.ortam.oyuncular.forEach(function (p) { var c = p._.ui; if (c && c._.istemci) { c._.istemci.guncelle(c._.ekran); c._.istemci.tik(); } }); } };

  return { Istemci: Istemci, esyaYaz: esyaYaz };
});
