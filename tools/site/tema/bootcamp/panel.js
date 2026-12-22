/* Mappet Bootcamp: createUI ile kurulan arayüzü taklit oyunun üstüne çizer.

   Yerleşim Mappet'in (McLib) kurallarını izler: yeri ve boyu rx/ry/x/y/w/h ile
   verilir, sütun ve satır kutuları içindekileri kendisi dizer, yüksekliği
   verilmeyen bileşen sıfır kalır ve görünmez. Renkler ve yazı tipi temsilidir. */
(function () {
  'use strict';

  var S = window.BootSimge;

  function yap(ad, sinif) { var e = document.createElement(ad); if (sinif) e.className = sinif; return e; }
  function rgb(n, a) { return 'rgba(' + [n >> 16 & 255, n >> 8 & 255, n & 255, a === undefined ? 1 : a].join() + ')'; }

  /** kutu: oyun alanı. s: { yolla(veri, son), kapat(), renkli(yazı), degisti(açık mı) } */
  function Panel(kutu, s) {
    var self = this;
    this.s = s; this.u = null; this.deger = {}; this.yaziNo = {}; this.bekleyen = null;
    this.k = yap('div', 'oy-panel'); this.k.hidden = true;
    this.k.setAttribute('role', 'dialog'); this.k.setAttribute('aria-label', 'Oyundaki arayüz');
    kutu.appendChild(this.k);
    this.k.addEventListener('keydown', function (o) { if (o.key === 'Escape' && self.u && self.u.kapanir) { o.stopPropagation(); self.kapat(); } });
    if ('ResizeObserver' in window) new ResizeObserver(function () { if (self.u) self.ciz(); }).observe(kutu);
  }

  Panel.prototype = {
    guncelle: function (u) {
      var yeni = JSON.stringify(u || null);
      if (yeni === this.eski) return;
      this.eski = yeni;
      var acildi = u && (!this.u || this.u.no !== u.no);
      if (acildi) { this.deger = {}; this.yaziNo = {}; clearTimeout(this.saat); this.bekleyen = null; }
      if (!!u !== !!this.u) this.s.degisti(!!u);
      this.u = u;
      this.k.hidden = !u;
      if (u) this.ciz(); else this.k.replaceChildren();
    },

    kapat: function () { if (this.bekleyen) this.yolla(); this.s.kapat(); },

    /** Yazı kutusu Mappet'teki gibi 200 ms sonra, düğme hemen gönderir; bekleyen yazı da aynı pakete girer. */
    degisti: function (id, deger, gecikme) {
      var self = this;
      if (!id) return;
      this.bekleyen = this.bekleyen || { veri: {} };
      this.bekleyen.veri[id] = deger; this.bekleyen.son = id;
      clearTimeout(this.saat);
      if (gecikme > 0) this.saat = setTimeout(function () { self.yolla(); }, gecikme); else this.yolla();
    },
    yolla: function () { var b = this.bekleyen; clearTimeout(this.saat); this.bekleyen = null; if (b) this.s.yolla(b.veri, b.son); },

    ciz: function () {
      var g = this.k.clientWidth, y = this.k.clientHeight, odak = this.k.contains(document.activeElement) ? document.activeElement : null;
      if (!g || !y) return;
      var o = this.o = Math.max(1.15, Math.min(2.6, g / 330, y / 190)), kimlik = odak && odak.dataset.id, imlec = odak && odak.selectionStart;
      this.k.style.setProperty('--o', o);
      this.k.classList.toggle('arka', !!this.u.arka);
      var ic = yap('div', 'pn-ic');
      this.yerlestir(this.u.kok, g / o, y / o, ic);
      var l = [ic];
      if (this.u.kapanir) {
        var self = this, x = yap('button', 'pn-kapat'); x.type = 'button'; x.textContent = 'Kapat (Esc)';
        x.addEventListener('click', function () { self.kapat(); });
        l.push(x);
      }
      this.k.replaceChildren.apply(this.k, l);
      if (kimlik) {
        var e = this.k.querySelector('[data-id="' + CSS.escape(kimlik) + '"]');
        if (e) { e.focus({ preventScroll: true }); if (imlec !== null && e.setSelectionRange) e.setSelectionRange(imlec, imlec); }
      }
    },

    /** d'nin çocuklarını W x H alana dizer. */
    yerlestir: function (d, W, H, dom) {
      var self = this, ic = d.ic || [], p = d.dolgu || 0, m = d.aralik || 0, y = p, x = p;
      function koy(c, r) { dom.appendChild(self.eleman(c, r)); }
      if (d.yon === 'sutun') {
        ic.forEach(function (c) {
          var h = self.yukseklik(c, W - 2 * p, H);
          y += c.m[0];
          koy(c, [p + c.m[3], y, W - 2 * p - c.m[1] - c.m[3], h]);
          y += h + c.m[2] + m;
        });
        dom.style.minHeight = (y - m + p) * this.o + 'px';
      } else if (d.yon === 'satir') {
        var bos = W - 2 * p - m * (ic.length - 1), pay = 0;
        ic.forEach(function (c) { var w = c.w.r * W + c.w.o; if (w) bos -= w; else pay++; });
        ic.forEach(function (c) {
          var w = c.w.r * W + c.w.o || bos / pay;
          koy(c, [x + c.m[3], p, w - c.m[1] - c.m[3], c.h.r * H + c.h.o || H - 2 * p]);
          x += w + m;
        });
      } else if (d.yon === 'izgara') {
        var adet = d.adet || (d.gen ? Math.max(1, Math.floor((W - 2 * p + m) / (d.gen + m))) : 1), gen = d.gen || (W - 2 * p - m * (adet - 1)) / adet, enUzun = 0;
        ic.forEach(function (c, i) {
          if (i && i % adet === 0) { y += enUzun + m; enUzun = 0; }
          var h = self.yukseklik(c, gen, H);
          enUzun = Math.max(enUzun, h);
          koy(c, [p + (i % adet) * (gen + m), y, gen, h]);
        });
        dom.style.minHeight = (y + enUzun + p) * this.o + 'px';
      } else {
        ic.forEach(function (c) {
          var w = c.w.r * W + c.w.o, h = self.yukseklik(c, w, H);
          koy(c, [c.x.r * W + c.x.o - (c.x.a || 0) * w, c.y.r * H + c.y.o - (c.y.a || 0) * h, w, h]);
        });
      }
    },
    /** Boyu verilmemiş sütun ve ızgara içindekiler kadar uzar; öteki bileşenlerde boy sıfırdır. */
    yukseklik: function (c, W, H) {
      var h = c.h.r * H + c.h.o, self = this;
      if (h || (c.yon !== 'sutun' && c.yon !== 'izgara')) return h;
      if (c.yon === 'izgara') { var n = c.adet || 1, s = Math.ceil((c.ic || []).length / n), e = Math.max.apply(null, [0].concat((c.ic || []).map(function (i) { return self.yukseklik(i, W, H); }))); return 2 * (c.dolgu || 0) + s * e + Math.max(0, s - 1) * (c.aralik || 0); }
      return (c.ic || []).reduce(function (t, i, n) { return t + self.yukseklik(i, W, H) + i.m[0] + i.m[2] + (n ? c.aralik || 0 : 0); }, 2 * (c.dolgu || 0));
    },

    eleman: function (c, r) {
      var self = this, o = this.o, e, id = c.id || '';
      if (c.tur === 'button') {
        e = yap('button', 'pn-dugme'); e.type = 'button'; e.append(this.s.renkli(c.yazi || ''));
        if (c.zemin !== undefined) e.style.setProperty('--z', rgb(c.zemin));
        e.addEventListener('click', function () { self.basildi = (self.basildi || 0) + 1; self.degisti(id, self.basildi, 0); });
      } else if (c.tur === 'textbox') {
        e = yap('input', 'pn-kutu'); e.type = 'text'; e.maxLength = c.enCok || 32; e.spellcheck = false; e.autocomplete = 'off';
        e.setAttribute('aria-label', c.ipucu || id || 'Yazı kutusu');
        if (!id || !(id in this.deger) || this.yaziNo[id] !== c.yaziNo) { this.deger[id] = c.yazi || ''; this.yaziNo[id] = c.yaziNo; }
        e.value = this.deger[id];
        e.addEventListener('input', function () { self.deger[id] = e.value; self.degisti(id, e.value, 200); });
      } else if (c.tur === 'toggle') {
        e = yap('button', 'pn-anahtar'); e.type = 'button'; e.setAttribute('role', 'switch');
        if (!id || !(id in this.deger)) this.deger[id] = !!c.durum;
        e.setAttribute('aria-checked', this.deger[id]); e.append(this.s.renkli(c.yazi || ''), yap('i'));
        e.addEventListener('click', function () { self.deger[id] = !self.deger[id]; e.setAttribute('aria-checked', self.deger[id]); self.degisti(id, self.deger[id], 0); });
      } else if (c.tur === 'item') {
        e = yap('span', 'pn-esya');
        if (c.esya) { var g = new Image(); g.src = S.simge(c.esya.id); g.alt = S.ad(c.esya.id); e.title = (c.esya.ad || S.ad(c.esya.id)).replace(/§./g, ''); e.appendChild(g); if (c.esya.n > 1) e.append(c.esya.n); }
      } else if (c.tur === 'layout') {
        e = yap('div', 'pn-duzen' + (c.kaydir ? ' kaydir' : ''));
        var ic = c.kaydir ? yap('div', 'pn-duzen') : e;
        this.yerlestir(c, r[2], r[3], ic);
        if (ic !== e) { ic.style.position = 'relative'; e.appendChild(ic); }
      } else {
        e = yap('span', 'pn-yazi ' + (c.tur === 'text' ? 'uzun' : '')); e.append(this.s.renkli(c.yazi || ''));
        if (c.zemin !== undefined) e.style.background = rgb(c.zemin, (c.zemin >>> 24) / 255);
        e.style.justifyContent = !c.yx ? 'flex-start' : c.yx >= 1 ? 'flex-end' : 'center';
        e.style.alignItems = !c.yy ? 'flex-start' : c.yy >= 1 ? 'flex-end' : 'center';
        if (c.tur === 'text') e.style.textAlign = !c.yx ? 'left' : c.yx >= 1 ? 'right' : 'center';
      }
      if (c.renk !== undefined) e.style.color = rgb(c.renk);
      if (id) e.dataset.id = id;
      if (c.ipucu && !e.title) e.title = c.ipucu.replace(/§./g, '');
      if (c.zeminsiz) e.classList.add('zeminsiz');
      if (!c.acik) e.disabled = true;
      if (!c.gorunur || (!r[3] && c.tur !== 'layout')) e.style.display = 'none';
      ['left', 'top', 'width', 'height'].forEach(function (k, i) { e.style[k] = Math.round(r[i] * o) + 'px'; });
      return e;
    }
  };

  window.BootPanel = Panel;
})();
