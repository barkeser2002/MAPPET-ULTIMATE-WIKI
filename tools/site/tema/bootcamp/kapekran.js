/* Mappet Bootcamp: sandık ekranı. Kuralı kap.js'tedir (Web Worker), burası yalnız gösterir:
   kabın gözleri, altında oyuncunun hızlı çubuğu. Bir eşyaya basınca öteki tarafa geçer. */
(function () {
  'use strict';

  function Kap(tz) {
    var a = tz.arac, self = this;
    this.tz = tz; this.no = null;
    this.k = a.yap('div', 'kp'); this.k.hidden = true; this.k.tabIndex = -1; this.k.setAttribute('role', 'dialog');
    a.sec('.oyun', tz.kutu).appendChild(this.k);
    this.k.addEventListener('keydown', function (o) { if (o.key === 'Escape' || o.key === 'e' || o.key === 'E') { o.preventDefault(); o.stopPropagation(); self.is({ kapat: 1 }); } });
    ['pointerdown', 'wheel', 'click'].forEach(function (t) { self.k.addEventListener(t, function (o) { o.stopPropagation(); }, { passive: true }); });
  }
  Kap.prototype = {
    is: function (i) { this.tz.yolla(Object.assign({ t: 'ek', ad: 'kap' }, i)); },
    gozler: function (l, ne) {
      var self = this, a = this.tz.arac, k = a.yap('div', 'kp-goz');
      l.forEach(function (e, i) {
        var d = a.dugme('', '', function () { var w = {}; w[ne] = i; self.is(w); }), y = e ? (e.ad || a.simge.ad(e.id)).replace(/§./g, '') : '';
        d.dataset.p = 'kap/' + ne + '/' + i; d.disabled = !e;
        d.setAttribute('aria-label', e ? y + (e.n > 1 ? ' x' + e.n : '') + ', göz ' + i : 'Boş göz ' + i);
        if (e) {
          var r = new Image(); r.src = a.simge.simge(e.id); r.alt = ''; d.appendChild(r); d.title = y + '\ngöz ' + i;
          if (e.n > 1) d.appendChild(a.yap('b', '', e.n));
        }
        k.appendChild(d);
      });
      return k;
    },
    guncelle: function (g) {
      var a = this.tz.arac, imza = JSON.stringify(g || null), kutu = a.sec('.oyun', this.tz.kutu);
      if (imza === this.imza) return;
      this.imza = imza;
      var yeni = g && g.no !== this.no, odak = !this.k.hidden && this.k.contains(document.activeElement) && document.activeElement.dataset.p;
      this.no = g ? g.no : null; this.k.hidden = !g; kutu.classList.toggle('konusuyor', !!g || kutu.classList.contains('konusuyor') && !this.acikti);
      this.acikti = !!g;
      if (!g) { this.k.replaceChildren(); return; }
      this.k.setAttribute('aria-label', g.ad);
      var self = this, ust = a.yap('header'), ad = a.yap('strong'), ic = a.yap('div', 'kp-ic');
      ad.append(a.renkli(g.ad)); ust.append(ad, a.dugme('', 'Kapat', function () { self.is({ kapat: 1 }); })); ust.lastChild.dataset.p = 'kap/kapat';
      ic.append(ust, this.gozler(g.goz, 'al'), a.yap('p', '', 'Hızlı çubuğun'), this.gozler(g.canta, 'koy'));
      this.k.replaceChildren(ic);
      if (yeni) { if (this.tz.oyun.sahne.birak) this.tz.oyun.sahne.birak(); this.k.focus({ preventScroll: true }); }
      else if (odak) (this.k.querySelector('[data-p="' + odak + '"]:not(:disabled)') || this.k).focus({ preventScroll: true });
    }
  };

  function tikla(tz, x, y, z) { if (tz.oyun.sahne.salla) tz.oyun.sahne.salla(); tz.is({ tur: 'blok', x: x, y: y, z: z, el: 'sag' }, 'tikla:' + x + ',' + y + ',' + z); }

  (window.BootEk = window.BootEk || []).push({
    // Hazır çözümün "tikla:x,y,z" izi dünyada da yapılır.
    yaptir: function (tz, iz) { var m = /^tikla:(-?\d+),(-?\d+),(-?\d+)$/.exec(iz); if (m) tz.is({ tur: 'blok', x: Number(m[1]), y: Number(m[2]), z: Number(m[3]), el: 'sag' }); },
    anlik: function (tz, d) { if (!tz.kapEkrani) { if (!d.kap) return; tz.kapEkrani = new Kap(tz); } tz.kapEkrani.guncelle(d.kap); },
    // Panel dersinde "tikla:2,64,4:Sandığa sağ tıkla" denetimi: dünyadaki o bloğa sağ tıklar.
    dugme: function (tz, ad, kutu) {
      var m = /^tikla:(-?\d+),(-?\d+),(-?\d+):(.+)$/.exec(ad), d;
      if (!m) return false;
      d = tz.arac.dugme('tz-tetik', m[4], function () { tikla(tz, Number(m[1]), Number(m[2]), Number(m[3])); }); d.dataset.p = 'tikla/' + m[1] + ',' + m[2] + ',' + m[3];
      kutu.appendChild(d); return true;
    },
    // Üç boyutlu ekranda bir bloğa sağ tıklamak: block_interact
    tikla: function (tz, tus, n) {
      if (tz.panelli && tus === 2 && n && !n.varlik && (((tz.adim || {}).ortam || {}).kontrol || []).some(function (k) { return k.indexOf('tikla:' + n.x + ',' + n.y + ',' + n.z + ':') === 0; })) { tikla(tz, n.x, n.y, n.z); return true; }
      if (tz.panelli || tus !== 2 || ((tz.adim || {}).ortam || {}).tetik !== 'blok' || !n || n.varlik) return;
      tz.olay({ tur: 'blok', x: n.x, y: n.y, z: n.z });
      return true;
    }
  });
})();
