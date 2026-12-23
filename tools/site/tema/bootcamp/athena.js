/* Mappet Bootcamp: Athena UI tuvali (mappet.createAthenaUI, p.openAthenaUI, p.getAthenaUI).

   Tuvali oyuncunun ekranı çizer; sunucuda yalnız açık ekranın kaydı durur (h.athena). Güncellemeler
   (text, value, color) handler dışında da hemen gider. Klavye olayı yoktur: düğme, kaydırıcı,
   bağlantı ve kapanış gelir. Çizimi athenaciz.js yapar.

   ortam.athena: true (sen), ["Ece", ...] (adı yazılanlar); yoksa kimsede Athena yoktur, tek oyunculudaki gibi.
   Hem Web Worker'da hem Node'da çalışır; uiyap.js'ten sonra yüklenir. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./taklit.js'), require('./denetim.js'), require('./uiyap.js').Istemci);
  else kur(kok.Taklit, kok.Denetim, kok.UIIstemci);
})(typeof self !== 'undefined' ? self : this, function (T, Denetim, Istemci) {
  'use strict';

  var A = T.arac, sinif = A.sinif, yeni = A.yeni, sayi = A.sayi, hataAt = A.hataAt;
  var KIMLIK = /^[A-Za-z0-9_.:-]{1,32}$/, EN_COK = 200, OLAY_SINIRI = 120;
  function tam(x, ad) { return Math.trunc(sayi(x, ad)) + 0; }
  function yazi(s, n) { return s === undefined || s === null ? '' : String(s).slice(0, n); }
  function arasi(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // ---- Kurucu ----

  function koy(k, v) { return function (o) { o._.n[k] = v; return o; }; }
  var Oge = sinif('IAthenaUIElement', {
    id: function (v) { v = yazi(v); return KIMLIK.test(v) ? koy('id', v)(this) : this; },
    color: function (r) { return r === undefined || r === null ? this : koy('renk', yazi(r, 16))(this); },
    scale: function (n) { return koy('olcek', arasi(sayi(n, 'scale'), 0.5, 4))(this); },
    align: function (s) { s = yazi(s).trim().toLowerCase(); return koy('yasla', /^c/.test(s) ? 'c' : /^r/.test(s) ? 'r' : 'l')(this); },
    wh: function (w, h) { this._.n.w = arasi(tam(w, 'wh'), 0, 640); this._.n.h = arasi(tam(h, 'wh'), 0, 480); return this; },
    primary: function () { return koy('ana', true)(this); },
    step: function (n) { return koy('adim', Math.max(0, sayi(n, 'step')))(this); },
    value: function (n) { return koy('deger', sayi(n, 'value'))(this); },
    text: function (s) { return koy('yazi', yazi(s, 200))(this); },
    code: function (s) { return koy('kod', yazi(s, 256))(this); }
  });
  function ekle(k, tur, x, y, ek) {
    var n = Object.assign({ tur: tur, x: tam(x, tur), y: tam(y, tur) }, ek);
    if (k._.ui.ogeler.length < EN_COK) k._.ui.ogeler.push(n);      // sınırı aşan öğe sessizce düşer
    return yeni(Oge, { n: n });
  }
  var Kurucu = sinif('IAthenaUIBuilder', {
    id: function (v) { v = yazi(v); if (KIMLIK.test(v)) this._.ui.sid = v; return this; },
    title: function (s) { this._.ui.baslik = yazi(s, 60); return this; },
    size: function (w, h) { this._.ui.w = arasi(tam(w, 'size'), 120, 640); this._.ui.h = arasi(tam(h, 'size'), 80, 480); return this; },
    background: function (v) { this._.ui.arka = !!v; return this; },
    closable: function (v) { this._.ui.kapanir = !!v; return this; },
    glyph: function (a, b) { a = yazi(a); b = yazi(b); if (a && a.length <= 10 && b.length <= 8 && Object.keys(this._.ui.harf).length < 64) this._.ui.harf[a] = b; return this; },
    rect: function (x, y, w, h) { return ekle(this, 'rect', x, y).wh(w, h); },
    text: function (s, x, y) { return ekle(this, 'text', x, y).text(s); },
    label: function (id, s, x, y) { return ekle(this, 'label', x, y).id(id).text(s); },
    key: function (t, x, y) { return ekle(this, 'key', x, y, { tus: yazi(t, 16), w: 18, h: 18 }); },
    button: function (id, s, x, y, w, h) { return ekle(this, 'button', x, y).id(id).text(s).wh(w, h); },
    slider: function (id, x, y, w, a, b, v) { return ekle(this, 'slider', x, y, { alt: sayi(a, 'slider'), ust: sayi(b, 'slider') }).id(id).value(v).wh(w, 12); },
    link: function (id, s, kod, x, y) { return ekle(this, 'link', x, y).id(id).text(s).code(kod); }
  });
  A.Fabrika.createAthenaUI = function (a, b) {
    var ui = { script: '', fonksiyon: '', sid: 'main', baslik: '', w: 320, h: 240, arka: true, kapanir: true, harf: {}, ogeler: [] };
    if (arguments.length) { ui.script = a && a._ && a.getScript ? a.getScript() : yazi(a); ui.fonksiyon = yazi(b); }
    return yeni(Kurucu, { ui: ui });
  };

  // ---- Açık ekranın kaydı ----

  /** Oyunun yazı tipinde olmayan harfler çevrilir, renk kodları silinir. */
  var CEVIR = { '\u2183': 'C', '\u201c': '"', '\u201d': '"', '\u2014': '-', '\u2013': '-', '\u2026': '...', '\u2605': '*', '\u2713': '+' };
  function temiz(s, harf) {
    return String(s).replace(/§./g, '').replace(/[^\u0020-\u024f]/g, function (h) { var k = 'U+' + h.charCodeAt(0).toString(16).toUpperCase(); return harf[h] !== undefined ? harf[h] : harf[k] !== undefined ? harf[k] : CEVIR[h] || '?'; });
  }
  function yenile(e, id, k, v) {
    e.ogeler.forEach(function (o) { if (o.id === id) { o[k] = k === 'yazi' ? temiz(v, e.harf) : v; if (k === 'deger') o.dNo = (o.dNo || 0) + 1; } });
    e.giden++;
  }
  function guncelle(k, cevir) {
    return function (id, v) {
      var s = this._.s; id = yazi(id);
      if (!s.acik || !KIMLIK.test(id)) return false;
      yenile(s.ekran, id, k, cevir(v)); this._.o.kirli = true;
      return true;      // paket gitti; böyle bir öğe yoksa oyuncunun ekranı onu yok sayar
    };
  }
  var Baglam = sinif('IAthenaUIContext', {
    getId: function () { return this._.s.sid; }, getLast: function () { return this._.s.son; }, getKind: function () { return this._.s.tur; }, getValue: function () { return this._.s.deger; },
    isClosed: function () { return !this._.s.acik; },
    text: guncelle('yazi', function (v) { return yazi(v, 200); }), value: guncelle('deger', function (v) { return sayi(v, 'value'); }), color: guncelle('renk', function (v) { return yazi(v, 16); }),
    close: function () { kapat(this._.o, this._.s); }
  });
  function kapat(o, s) { if (!s || !s.acik) return; s.acik = false; o.kirli = true; }

  Object.assign(A.Oyuncu, {
    hasAthenaUI: function () { return this._.o.athenaVar(this); },
    openAthenaUI: function (k) {
      var h = this._, ui = k && k._ && k._.ui;
      if (k && !ui) hataAt('java.lang.ClassCastException', 'openAthenaUI, mappet.createAthenaUI ile kurulan bir tuval ister.' + (k._ ? ' createUI penceresi openUI ile açılır.' : ''));
      if (!ui || !this.hasAthenaUI() || JSON.stringify(ui).length > 262144) return false;
      var e = JSON.parse(JSON.stringify(ui)); delete e.script; delete e.fonksiyon;
      e.no = h.o.sayac++; e.giden = 0;
      e.ogeler.forEach(function (n) { if (n.yazi !== undefined) n.yazi = temiz(n.yazi, e.harf); });
      h.athena = Object.assign(h.athena || { pencere: 0, sayi: 0 }, { script: ui.script, fonksiyon: ui.fonksiyon, sid: ui.sid, acik: true, son: '', tur: '', deger: 0, ekran: e });
      if (h.ui) h.o.kapanacak.push(this);      // ekranda tek GUI durur: Mappet penceresi kapanır
      h.o.kirli = true;
      return true;
    },
    getAthenaUI: function () { return this._.athena ? yeni(Baglam, { o: this._.o, p: this, s: this._.athena }) : null; },
    closeAthenaUI: function () { kapat(this._.o, this._.athena); }
  });
  var eskiAc = A.Oyuncu.openUI;
  A.Oyuncu.openUI = function () { var r = eskiAc.apply(this, arguments), s = this._.athena; if (s && s.acik) this._.o.athenaOlay(this, { tur: 'close' }); return r; };

  Object.assign(T.Ortam.prototype, {
    athenaVar: function (p) { return !!(this.athena && this.athena[p._.ad]); },
    /** Oyuncunun ekranından gelen olay: { tur, id, deger }. Kapalı ekranın olayı yok sayılır. */
    athenaOlay: function (p, i) {
      var s = p._.athena, bos = { hata: null, iptal: false };
      if (!s || !s.acik || typeof i.deger === 'string' && isNaN(Number(i.deger))) return bos;      // sayıya çevrilemeyen değer paketi düşürür
      if (this.tick - s.pencere > 200) { s.pencere = this.tick; s.sayi = 0; }
      if (++s.sayi > OLAY_SINIRI) return bos;      // 10 saniyede 120 olay; fazlası düşer
      s.son = i.id || ''; s.tur = i.tur; s.deger = isFinite(i.deger) ? Number(i.deger) : 0;
      if (i.tur === 'close') kapat(this, s);
      this.kirli = true;
      return s.script && s.fonksiyon ? this.tetikle(s.fonksiyon, p, { sid: s.sid, kind: s.tur, id: s.son, value: s.deger }) : bos;
    },
    /** Bağlantı: kod oyuncunun ağzından sohbete yazılır. */
    athenaBag: function (p, n) {
      var kod = String(n.kod || '');
      if (kod) this.yay({ t: 'sohbet', kim: p._.uuid, yazi: kod.charAt(0) === '/' ? kod : '<' + p._.ad + '> ' + kod, herkese: kod.charAt(0) !== '/', oyuncudan: true });
      return this.athenaOlay(p, { tur: 'link', id: n.id });
    }
  });

  var IMZA = {
    IScriptFactory: { createAthenaUI: [0, 2] }, IScriptPlayer: { hasAthenaUI: [0], openAthenaUI: [1], getAthenaUI: [0], closeAthenaUI: [0] },
    IAthenaUIBuilder: { id: [1], title: [1], size: [2], background: [1], closable: [1], glyph: [2], rect: [4], text: [3], label: [4], key: [3], button: [6], slider: [7], link: [5] },
    IAthenaUIElement: { id: [1], color: [1], scale: [1], align: [1], wh: [2], primary: [0], step: [1], value: [1], text: [1], code: [1] },
    IAthenaUIContext: { getId: [0], getLast: [0], getKind: [0], getValue: [0], isClosed: [0], text: [2], value: [2], color: [2], close: [0] }
  };
  T.KUR.push(function (o, ayar) {
    var v = ayar.athena; o.athena = {};
    if (v === true) o.athena[o.ben._.ad] = true; else (v || []).forEach(function (ad) { o.athena[ad] = true; });
    // Ekran açıkken oyuncunun kısayol tuşları işlemez (tuşlar: savas.js)
    if (T.Ortam.prototype.tusGeldi) o.tusGeldi = function (p, kod, basili) { if (!(basili && (p._.ui || p._.athena && p._.athena.acik))) T.Ortam.prototype.tusGeldi.apply(this, arguments); };
    // ai/api.txt bu sınıfları henüz saymıyor: yazım önerisi ve bilgi sayısı denetimi için eklenir
    if (o.api.IMappetUIBuilder) for (var s in IMZA) { o.api[s] = o.api[s] || {}; for (var y in IMZA[s]) if (!o.api[s][y]) o.api[s][y] = IMZA[s][y].map(function (n) { return [n, n]; }); }
  });
  T.EK.athena = function (o, i) {
    var p = o.ben, s = null, l = p._.athena ? p._.athena.ekran.ogeler : [];
    if (i.hile && o.script && !(p._.athena && p._.athena.acik)) o.tetikle('main', p);
    if (i.degis) { o.athena[p._.ad] = !o.athena[p._.ad]; kapat(o, p._.athena); if (!o.athena[p._.ad]) p._.athena = null; o.kirli = true; return; }
    l.forEach(function (x) { if (!i.hile && i.tur === 'slider' && x.tur === 'slider' && x.id === i.id) x.deger = i.deger; });
    if (i.tur === 'link') { if (l[i.no]) s = o.athenaBag(p, l[i.no]); } else s = o.athenaOlay(p, i);
    if (s && s.hata) o.olayHatasi = s.hata;
  };
  T.ANLIK.push(function (o, d) { var s = o.ben._.athena; d.athena = { var_: o.athenaVar(o.ben), ekran: s && s.acik ? s.ekran : null }; });

  // ---- Denetim yöntemleri ----

  var D = Denetim.Deneme.prototype, Kaldi = Denetim.Kaldi, sade = Denetim.sade;

  /** Öğenin kapladığı alan: { x, y, w, h }. */
  function alan(n) {
    if (n.w !== undefined) return { x: n.x, y: n.y, w: n.w, h: n.h };
    var o = n.olcek || 1, w = Istemci.yaziGen(n.yazi || '') * o;
    return { x: n.x - (n.yasla === 'c' ? w / 2 : n.yasla === 'r' ? w : 0), y: n.y, w: w, h: 9 * o };
  }
  /** Oyuncunun ekranındaki tuval ya da null. */
  D.tuval = function (kim) {
    var s = (kim || this.oyuncu)._.athena, e = s && s.acik && s.ekran;
    if (!e) return null;
    return {
      no: e.no, sid: e.sid, baslik: e.baslik, w: e.w, h: e.h, arka: e.arka, kapanir: e.kapanir, giden: e.giden, ogeler: e.ogeler,
      yazilar: e.ogeler.filter(function (n) { return n.yazi; }).map(function (n) { return n.yazi; }),
      turden: function (t) { return e.ogeler.filter(function (n) { return n.tur === t; }); },
      varMi: function (id) { return e.ogeler.filter(function (n) { return n.id === id; })[0] || e.ogeler.filter(function (n) { return n.yazi && sade(n.yazi) === sade(id); })[0] || null; },
      bul: function (id) { var n = this.varMi(id); if (!n) throw new Kaldi('Tuvalde id\'si ya da yazısı "' + id + '" olan bir öğe yok.'); return n; },
      yer: function (id) { return alan(typeof id === 'object' ? id : this.bul(id)); },
      /** Bu noktada en üstte duran karenin rengi; kare yoksa ''. */
      renkte: function (x, y) { var n = e.ogeler.filter(function (n) { return n.tur === 'rect' && x >= n.x && y >= n.y && x < n.x + n.w && y < n.y + n.h; }).pop(); return n ? n.renk || 'panel' : ''; },
      /** Tuvalin dışına taşan ilk öğenin adı ya da ''. */
      tasan: function () { var l = e.ogeler.filter(function (n) { var r = alan(n); return r.x < 0 || r.y < 0 || r.x + r.w > e.w || r.y + r.h > e.h; }); return l.length ? l[0].yazi || l[0].id || l[0].tur : ''; },
      /** Üst üste binen iki yazı, düğme, kaydırıcı ya da tuşun adı: "Ses ile Kapat". */
      binen: function () {
        var l = e.ogeler.filter(function (n) { return n.tur !== 'rect' && (n.yazi !== '' || n.w); }), j, k, a, b;
        for (j = 0; j < l.length; j++) for (k = j + 1; k < l.length; k++) { a = alan(l[j]); b = alan(l[k]); if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) return (l[j].yazi || l[j].id || l[j].tus) + ' ile ' + (l[k].yazi || l[k].id || l[k].tus); }
        return '';
      }
    };
  };
  /** Açık tuval; yoksa denetim kalır. */
  D.acikTuval = function (kim) { var t = this.tuval(kim); if (!t) throw new Kaldi('Ekranda açık bir Athena tuvali yok. p.openAthenaUI(ui) çağrıldı mı?'); return t; };
  /** Düğmeye ya da bağlantıya basar (id ya da yazı). */
  D.tuvalBas = function (id, kim) {
    var t = this.acikTuval(kim), n = t.bul(id), p = kim || this.oyuncu;
    if (!/^(button|link)$/.test(n.tur)) throw new Kaldi('"' + id + '" basılan bir öğe değil.');
    if (n.x >= t.w || n.y >= t.h || n.w <= 0) throw new Kaldi('"' + id + '" tuvalin dışında kaldı, oyuncu ona basamaz.');
    this._bak(n.tur === 'link' ? this.ortam.athenaBag(p, n) : this.ortam.athenaOlay(p, { tur: 'button', id: n.id }));
  };
  /** Kaydırıcıyı bir değere sürükleyip bırakır. Aralık ve adım oyuncunun ekranında uygulanır. */
  D.tuvalKaydir = function (id, v, kim) {
    var n = this.acikTuval(kim).bul(id), p = kim || this.oyuncu;
    if (n.tur !== 'slider') throw new Kaldi('"' + id + '" bir kaydırıcı değil.');
    if (n.adim) v = n.alt + Math.round((v - n.alt) / n.adim) * n.adim;
    n.deger = arasi(v, n.alt, n.ust);
    this._bak(this.ortam.athenaOlay(p, { tur: 'slider', id: n.id, deger: n.deger }));
  };
  /** Oyuncu Esc'e basar. closable(false) ise bir şey olmaz: false. */
  D.tuvalKapat = function (kim) { var t = this.tuval(kim); if (!t || !t.kapanir) return false; this._bak(this.ortam.athenaOlay(kim || this.oyuncu, { tur: 'close' })); return true; };
  /** Hileli istemci: ekranda olmayan bir olayı yollar. */
  D.tuvalPaket = function (tur, id, deger, kim) { this._bak(this.ortam.athenaOlay(kim || this.oyuncu, { tur: tur, id: id, deger: deger })); };

  return { temiz: temiz };
});
