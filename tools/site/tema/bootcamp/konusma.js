/* Mappet Bootcamp: oyundaki konuşma ekranı. NPC'nin sözü harf harf akar, yanıtlar numaralıdır (1-9 tuşları).
   Görev ve üretim masası ekranları da burada açılır (gorevCiz, masaCiz: ilgili dosyalar ekler). */
(function () {
  'use strict';
  function yap(ad, sinif, yazi) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi !== undefined) e.textContent = yazi; return e; }

  /** s: { renkli(yazi), is(iş, ad), degisti(açık mı) } */
  function Konusma(kutu, s) {
    var self = this;
    this.s = s; this.g = null;
    this.k = yap('div', 'kn'); this.k.hidden = true; this.k.tabIndex = -1; this.k.setAttribute('role', 'dialog'); this.k.setAttribute('aria-label', 'Diyalog');
    kutu.appendChild(this.k);
    this.k.addEventListener('keydown', function (o) {
      if (o.ctrlKey || o.metaKey || o.altKey || /^(INPUT|SELECT)$/.test(o.target.tagName)) return;
      var n = /^(?:Digit|Numpad)([1-9])$/.exec(o.code);
      if (n && self.g.yanitlar[n[1] - 1]) { o.preventDefault(); self.sec(n[1] - 1); }
      else if (self.tuslar[o.key.toUpperCase()]) { o.preventDefault(); self.s.is({ tur: 'uret', no: self.tuslar[o.key.toUpperCase()].no }); }
      else if (o.key === 'Escape') { o.preventDefault(); o.stopPropagation(); self.kapat(); }
      else if (o.key === ' ' && self.akan) { o.preventDefault(); self.bitir(); }
    });
    ['pointerdown', 'wheel', 'click'].forEach(function (t) { self.k.addEventListener(t, function (o) { o.stopPropagation(); }, { passive: true }); });
  }
  Konusma.prototype = {
    guncelle: function (g) {
      var once = this.g;
      if ((g && g.no) === (once && once.no)) { if (g && JSON.stringify(g) !== JSON.stringify(once)) { this.g = g; this.ciz(true); } return; }
      if (!g || !once || g.id !== once.id) { this.gorevNo = 0; this.tarifNo = 0; }
      this.g = g; clearInterval(this.akan); this.akan = 0;
      if (!g) { var icerde = this.k.contains(document.activeElement); this.k.hidden = true; this.k.replaceChildren(); this.s.degisti(false, icerde); return; }
      this.k.hidden = false; this.ciz(); if (!once) this.s.degisti(true);
      this.k.focus({ preventScroll: true });
    },
    ciz: function (yazili) {
      var self = this, g = this.g, soz = yap('p', 'kn-soz'), l = yap('ol', 'kn-yanit'), ic = yap('div', 'kn-ic'), odak = this.k.contains(document.activeElement) && document.activeElement.dataset.p;
      this.eylem = null; this.tuslar = {};
      this.soz = soz; soz.append(this.s.renkli(g.metin)); soz.hidden = !g.metin; soz.setAttribute('aria-live', 'polite');
      g.yanitlar.forEach(function (y, i) {
        var d = yap('button'); d.type = 'button'; d.dataset.p = 'yanit/' + i; d.append(yap('i', '', i + 1), yap('span')); d.lastChild.append(self.s.renkli(y.metin || '(boş yanıt)'));
        if (y.renk && y.renk !== '#ffffff') d.style.setProperty('--r', y.renk);
        d.addEventListener('click', function () { self.sec(i); }); var li = yap('li'); li.append(d); l.append(li);
      });
      ic.append(soz);
      if (g.gorevler && this.gorevCiz) ic.append(this.gorevCiz(g.gorevler)); else if (g.masa && this.masaCiz) ic.append(this.masaCiz(g.masa)); else if (g.yanitlar.length) ic.append(l);
      if (this.eylem) { var sira = yap('div', 'kn-sira'); sira.append(this.eylem); ic.append(sira); }
      if (g.tekMasa) ic.classList.add('kn-tek');
      else if (g.gorevler || g.masa) { var geri = yap('button', 'kn-geri', 'Geri'); geri.type = 'button'; geri.dataset.p = 'yanit/geri'; geri.addEventListener('click', function () { self.sec(-1); }); if (this.eylem) this.eylem.before(geri); else ic.append(geri); }
      this.alt = yap('p', 'kn-alt', g.kapanir && !matchMedia('(pointer: coarse)').matches ? 'Diyaloğu kapatmak için Esc tuşuna basın...' : '');
      var x = yap('button', 'kn-x', 'Kapat'); x.type = 'button'; x.dataset.p = 'konusma/kapat'; x.addEventListener('click', function () { self.kapat(); });
      this.k.replaceChildren(x, ic, this.alt);
      if (yazili && odak) { odak = this.k.querySelector('[data-p="' + odak + '"]'); (odak || this.k).focus({ preventScroll: true }); }
      if (!yazili) this.akit();
    },
    /** Sözü harf harf açar. Tıklayınca ya da Boşluk ile hemen biter. */
    akit: function () {
      var self = this, soz = this.soz, n = 0, w = document.createTreeWalker(soz, NodeFilter.SHOW_TEXT), l = [], t;
      while ((t = w.nextNode())) { l.push([t, t.data]); }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || !soz.textContent) return;
      var top = l.reduce(function (a, x) { return a + x[1].length; }, 0);
      soz.setAttribute('aria-label', soz.textContent);
      function yaz() { var k = n; l.forEach(function (x) { x[0].data = x[1].slice(0, Math.max(0, k)); k -= x[1].length; }); }
      yaz(); soz.style.minHeight = '';
      this.akan = setInterval(function () { n += 2; if (n >= top) self.bitir(); else yaz(); }, 33);
      this.bitir = function () { clearInterval(self.akan); self.akan = 0; l.forEach(function (x) { x[0].data = x[1]; }); };
      soz.addEventListener('click', this.bitir);
    },
    bitir: function () { },
    sec: function (i) { this.s.is({ tur: 'konusma', yanit: i }); },
    kapat: function () {
      if (!this.g) return;
      if (!this.g.kapanir && (this.g.yanitlar.length || this.g.masa || this.g.gorevler)) { this.alt.textContent = 'Bu diyalog kapatılamaz. Devam etmek için bir yanıt seçin.'; this.alt.classList.add('uyari'); return; }
      this.s.is({ tur: 'konusma', kapat: true });
    }
  };
  window.BootKonusma = Konusma;
})();
