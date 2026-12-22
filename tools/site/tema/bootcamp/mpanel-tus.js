/* Mappet Bootcamp: Sunucu ayarları içindeki "Tetikleyici kısayol tuşları düzenleyici".
   Kayıtlar kurulum.hotkeys içinde durur: { tur: "tus", tus: 19, birak: false, tetik: [...], kosul: {...} }. Davranışı savas.js'te. */
(function () {
  'use strict';

  var P = window.BootMPanel, A = P.arac, T = window.Tuslar, yap = A.yap, dugme = A.dugme;

  P.ALAN.tuskodu = function (v, a, d) {
    var k = yap('div', 'mp-tuskodu'), b = dugme('mp-tetik', '', 'alan/tus/bas'), dinliyor = false, s;
    function yaz() { b.textContent = dinliyor ? 'Bir tuşa bas...' : T.ad(v.tus) + (v.tus ? ' (' + v.tus + ')' : ''); b.classList.toggle('dinliyor', dinliyor); }
    b.addEventListener('click', function () { dinliyor = !dinliyor; yaz(); });
    b.addEventListener('keydown', function (o) {
      if (!dinliyor) return;
      o.preventDefault(); o.stopPropagation();
      // Oyunda da Esc tuşu boşaltır.
      var kod = o.key === 'Escape' ? 0 : T.olaydan(o);
      if (!kod && o.key !== 'Escape') return;
      dinliyor = false; v.tus = kod; s.value = kod ? String(kod) : ''; yaz(); d();
    });
    b.addEventListener('blur', function () { if (dinliyor) { dinliyor = false; yaz(); } });
    s = A.secmeli([['', '(yok)']].concat(Object.keys(T.KOD).map(function (x) { return [String(T.KOD[x]), x]; })), v.tus ? String(v.tus) : '', function (y) { v.tus = Number(y) || 0; yaz(); d(); });
    s.setAttribute('aria-label', 'Tuşu listeden seç'); s.dataset.p = 'alan/tus/liste';
    yaz(); k.append(b, s); return k;
  };

  P.BLOK.tus = {
    baslik: 'Tetikleyici kısayol tuşları düzenleyici', tek: 'tus', ekle: '',
    turler: { tus: ['Tetikleyici kısayol tuşu', { tus: 0, birak: false, tetik: [], kosul: { kip: 'kosul', bloklar: [], ifade: '' } }, [['tus', 'Kısayol tuşu', 'tuskodu'], ['birak', 'Aç/kapat modu', 'evet'], ['tetik', 'Tetikleyici', 'tetik'], ['kosul', 'Etkin', 'kosul']]] },
    ortak: [],
    ozet: function (t) { var b = (t.tetik || [])[0]; return T.ad(t.tus) + (t.birak ? ' (aç/kapat)' : '') + (b ? ': ' + (b.ad || b.komut || b.anahtar || b.tur) + (b.fonksiyon ? ' (' + b.fonksiyon + ')' : '') : ''); }
  };

  // Tek türü olan düzenleyicide "+ Ekle" sormadan ekler.
  var eskiKaplama = P.prototype.kaplamaCiz;
  P.prototype.kaplamaCiz = function (menu) {
    var k = this.kaplama, t = P.BLOK[k.tur];
    if (menu && t.tek) { k.liste.push(Object.assign({ tur: t.tek }, JSON.parse(JSON.stringify(t.turler[t.tek][1])))); k.secili = k.liste.length - 1; this.degisti(); menu = false; }
    return eskiKaplama.call(this, menu);
  };

  var eskiAyarlar = P.prototype.ayarlarCiz;
  P.prototype.ayarlarCiz = function (ic) {
    var self = this;
    eskiAyarlar.call(this, ic);
    var f = ic.querySelector('.mp-form'), n = (this.v.hotkeys || []).length, b;
    if (!f) return;
    b = dugme('mp-tetik mp-kisayol', 'Tetikleyici kısayol tuşlarını düzenle... (' + A.sayi(n) + ')', 'kisayol', function () { self.v.hotkeys = self.v.hotkeys || []; self.kaplamaAc({ tur: 'tus', liste: self.v.hotkeys, baslik: 'sunucu', donus: 'kisayol' }); });
    f.prepend(b);
  };
})();
