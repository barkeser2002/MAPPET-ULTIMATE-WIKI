/* Mappet Bootcamp: diyaloglar. Düğümlerle kurulan konuşmayı taklit dünyada yürütür.

   dialogues: { demirci: { kapanir: true, kapanis: [], ana: 1,
       dugum: [{ no: 1, tur: "tepki", x, y, metin, ses, okundu, isaret }, { no: 2, tur: "yanit", metin, renk }, ...],
       bag: [[1, 2], [1, 3]] } }                       bağların sırası çocukların sırasıdır

   Düğümlerin ne döndürdüğü Mappet'teki gibidir: -1 dur, 0 bütün çocuklar, n yalnız n. çocuk. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./npc.js'), require('./kayit.js'));
  else kur(kok.Sistem, kok.Kayit);
})(typeof self !== 'undefined' ? self : this, function (Sistem, K) {
  'use strict';

  var P = Sistem.prototype;

  function cocuklar(d, no) { return d.bag.filter(function (b) { return b[0] === no; }).map(function (b) { return dugum(d, b[1]); }).filter(Boolean); }
  function dugum(d, no) { return d.dugum.filter(function (g) { return g.no === no; })[0] || null; }
  function ikili(g, sonuc) { return g.ikili ? sonuc ? 1 : 2 : sonuc ? 0 : -1; }

  /** Düğüm türleri: (düğüm, bağlam) -> hangi çocuklar. Görev, zincir ve masa düğümlerini gorev.js ile uretim.js doldurur. */
  Sistem.DUGUM = {
    tepki: function (g, c) { c.tepki = g; return 0; },
    yanit: function (g, c) { c.yanitlar.push(g); return -1; },
    masa: function (g, c) { c.yanitlar = []; c.masa = g; return -1; },
    gorev: function (g, c) {
      if (g.atla && this.gorevBitti && this.gorevBitti(c.oyuncu, g.gorev)) return 0;
      c.yanitlar = []; c.gorev = g; return -1;
    },
    zincir: function (g, c) { c.yanitlar = []; c.zincir = g; return -1; },
    kosul: function (g, c) { return ikili(g, this.kosulTutar(g.kosul, c.b, true)); },
    komut: function (g, c) { return ikili(g, this.komut(this.doldur(g.komut, c.b), c.b.ozne, true) > 0); },
    tetik: function (g, c) { var b = this.baglam(c.b.ozne, c.b.nesne, c.b.deger); this.tetik(g.tetik, b, 'dialogues/' + c.id + '/' + g.no); return ikili(g, !b.iptal); },
    yorum: function () { return 0; }
  };

  /** Düğümden başlayıp çocuklarına iner. atla: ilk düğümün kendisi çalışmaz (seçilen yanıt). */
  P.dugumYurut = function (d, g, c, atla) {
    if (!g || c.sayi >= 1000 || c.derin >= 200) return;
    var s = atla ? 0 : Sistem.DUGUM[g.tur].call(this, g, c), l, self = this;
    if (s >= 0) {
      l = cocuklar(d, g.no); c.derin++;
      if (s === 0) l.forEach(function (x) { self.dugumYurut(d, x, c); }); else if (s <= l.length) this.dugumYurut(d, l[s - 1], c);
      c.derin--;
    }
    c.sayi++;
  };

  /** Oyuncuya diyaloğu açar. Hiçbir tepki düğümüne varılmazsa ekran açılmaz; Mappet bunu söylemez. */
  P.diyalogAc = function (p, id, b) {
    var d = (this.k.dialogues || {})[id], c;
    if (!d) return false;
    masaBirak(p);
    c = { d: d, id: id, b: b, oyuncu: p, tepki: null, yanitlar: [], masa: null, gorev: null, zincir: null, sayi: 0, derin: 0 };
    p._.konusan = c;
    this.dugumYurut(d, dugum(d, d.ana), c);
    if (c.tepki) this.konusmaGoster(p, null);
    else { p._.konusan = null; this.not('"' + id + '" diyaloğu açılmadı: ' + (d.ana === null || !dugum(d, d.ana) ? 'giriş düğümü işaretlenmemiş.' : 'giriş düğümünden bir tepki düğümüne varılamadı.') + ' Gerçek Mappet bunu oyunda söylemez.'); }
    return !!c.tepki;
  };
  /** Konuşmadan açılan masa konuşmanın parçasıdır: sahne değişince ya da konuşma kapanınca o da kapanır. */
  function masaBirak(p) { if (p._.masa && p._.masa.b) p._.masa = null; }
  P.konusmaGoster = function (p, onceki) {
    var c = p._.konusan, self = this, o = this.o, t = c.tepki || { metin: '' }, g;
    masaBirak(p);
    g = p._.konusma = {
      no: o.sayac++, id: c.id, metin: this.doldur(t.metin, c.b), kapanir: c.d.kapanir, morph: t.morph || '',
      yanitlar: c.yanitlar.map(function (y) { return { metin: self.doldur(y.metin, c.b), renk: y.renk }; }),
      masa: c.masa && this.masaAc ? this.masaAc(p, c.masa.masa, c.b) : null, gorevler: (c.gorev || c.zincir) && this.gorevSun ? this.gorevSun(p, c) : null
    };
    if (c.tepki && t.okundu) p._.defter.add('dialogue.' + c.id + (t.isaret ? ':' + t.isaret : ''), 1);
    if (c.tepki && t.ses) o.yay({ t: 'ses', kim: p._.uuid, ad: t.ses.replace(/^minecraft:/, ''), perde: 1 });
    o.yay({ t: 'konusma', kim: p._.uuid, id: c.id, metin: g.metin });
    if (!g.metin && !g.yanitlar.length && !g.masa && !g.gorevler) this.konusmaKapat(p, true);
    o.kirli = true;
  };
  /** Yanıt seçer; -1 üretim ya da görev ekranındaki "Geri" düğmesidir. */
  P.yanitSec = function (p, i) {
    var c = p._.konusan, d, g;
    if (!c) return false;
    g = i >= 0 && i < c.yanitlar.length ? c.yanitlar[i] : i < 0 ? c.zincir || c.gorev || c.masa : null;
    if (!g) return false;
    d = c.d; c.tepki = null; c.yanitlar = []; c.masa = c.gorev = c.zincir = null; c.sayi = c.derin = 0;
    this.o.yay({ t: 'yapildi', ad: 'yanit:' + c.id + ':' + g.no });
    this.dugumYurut(d, g, c, true);
    if (p._.konusan === c) this.konusmaGoster(p);
    return true;
  };
  P.konusmaKapat = function (p, zorla) {
    var c = p._.konusan, g = p._.konusma;
    if (!c || !zorla && !g.kapanir && (g.yanitlar.length || g.masa || g.gorevler)) return false;
    p._.konusan = p._.konusma = null; masaBirak(p); this.o.kirli = true;
    this.o.yay({ t: 'yapildi', ad: 'konusma:kapandi:' + c.id });
    this.tetik(c.d.kapanis, this.baglam(c.b.ozne, c.b.nesne, c.b.deger), 'dialogues/' + c.id + '/kapanis');
    return true;
  };
  /** Bu diyalog okunmuş mu? Defterdeki satır: dialogue.demirci ya da dialogue.demirci:isaret */
  P.okundu = function (p, id, isaret) { return p._.defter.getNumber('dialogue.' + id + (isaret ? ':' + isaret : '')) > 0; };

  Sistem.TETIK.dialogue = function (t, b) {
    var p = this.varlik('player', b);
    if (!t.ad || !p) return;
    if (!(this.k.dialogues || {})[t.ad]) { this.not('Tetikleyici "' + t.ad + '" diyaloğunu aradı, bulamadı.'); return; }
    this.diyalogAc(p, t.ad, this.baglam(b.ozne, b.nesne, b.deger));
  };
  Sistem.IS.konusma = function (i) { return i.kapat ? this.o.ben._.konusan ? this.konusmaKapat(this.o.ben) : this.masaKapat && this.masaKapat(this.o.ben) : this.yanitSec(this.o.ben, i.yanit); };
  Sistem.KOMUT.dialogue = {
    open: {
      en: 2, kullanim: '<hedef> <diyalog>', yap: function (a, kim, yanlis) {
        var h = this.hedefBul(a[0], kim);
        if (!h || !h.ozne || !h.ozne.isPlayer()) return yanlis('"' + a[0] + '" oyuncusu bulunamadı');
        if (!(this.k.dialogues || {})[a[1]]) return yanlis('"' + a[1] + '" kimlikli diyalog yok.');
        this.diyalogAc(h.ozne, a[1], this.baglam(h.ozne)); return 1;
      }
    }
  };
  Sistem.TAMAMLA['<diyalog>'] = 'dialogues';
  // Kurulum değişince açık konuşma kapanır: düğümler artık başka olabilir.
  Sistem.KUR.push(function () { this.o.oyuncular.forEach(function (p) { p._.konusan = p._.konusma = null; }); });
  return Sistem;
});
