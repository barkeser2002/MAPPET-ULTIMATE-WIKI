/* Mappet Bootcamp: Athena UI tuvalinin ekrandaki hali.

   Kaydı athena.js tutar; burada yalnız çizilir ve basılanlar geri yollanır. Tuval 320 x 240 gibi kendi
   biriminde kurulur, oyun ekranına sığacak kadar büyütülür. Açıkken oyuncu yürüyemez (.ui-acik).
   Düğmelerin data-p adları: ath/<id>, ath-kapat. "kontrol" listesine yazılabilenler: "athena" (oyuncuda
   Athena olsun, olmasın) ve ["athenaPaket", yazı, tür, id, değer] (hileli istemcinin yolladığı olay). */
(function () {
  'use strict';

  var RENK = { accent: '#4d8dff', hi: '#8fb8ff', text: '#e8ecf4', dim: '#8d95a8', green: '#46c978', red: '#e5554f', amber: '#f0b03f', white: '#ffffff', black: '#000000', panel: '#2b3142' };
  var TUS = { up: '↑', yukari: '↑', down: '↓', asagi: '↓', left: '←', sol: '←', right: '→', sag: '→', shift: '⇧', ctrl: 'Ctrl', alt: 'Alt', enter: '↵', backspace: '⌫', esc: 'Esc', tab: '⇥', space: '␣', bosluk: '␣', win: '⌘' };
  function yap(ad, sinif) { var e = document.createElement(ad); if (sinif) e.className = sinif; return e; }
  function renk(s, yoksa) {
    var m;
    if (RENK[s]) return RENK[s];
    if (/^#[0-9a-f]{6}$/i.test(s || '')) return s;
    m = /^#([0-9a-f]{2})([0-9a-f]{6})$/i.exec(s || '');
    return m ? '#' + m[2] + m[1] : RENK[yoksa] || yoksa;
  }

  function Tuval(tz) {
    var self = this, k = this.k = yap('div', 'oy-ath');
    this.tz = tz; this.kutu = tz.arac.sec('.oyun', tz.kutu); this.e = null; this.l = [];
    k.hidden = true; k.tabIndex = -1; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', 'Oyundaki Athena tuvali');
    this.karart = yap('div', 'oy-karart ath-karart'); this.karart.hidden = true; this.kutu.insertBefore(this.karart, tz.arac.sec('.oy-sohbet', this.kutu));
    this.kutu.appendChild(k);
    k.addEventListener('keydown', function (o) { if (o.key === 'Escape') { o.preventDefault(); o.stopPropagation(); if (self.e && self.e.kapanir) self.cik(); } });
    ['pointerdown', 'click', 'wheel', 'contextmenu'].forEach(function (t) { k.addEventListener(t, function (o) { o.stopPropagation(); if (t === 'contextmenu') o.preventDefault(); }, { passive: t !== 'contextmenu' }); });
    if ('ResizeObserver' in window) new ResizeObserver(function () { if (self.e) self.olcekle(); }).observe(this.kutu);
  }

  Tuval.prototype = {
    yolla: function (m) { this.tz.yolla(Object.assign({ t: 'ek', ad: 'athena' }, m), true); },
    cik: function () { this.yolla({ tur: 'close' }); },
    acik: function (b) {
      this.karart.hidden = !(b && this.e && this.e.arka);
      if (!b && this.kutu.querySelector('.oy-panel:not([hidden])')) { this.k.hidden = true; return; }      // yerini createUI penceresi aldı
      [this.tz.kutu, this.kutu].forEach(function (x) { x.classList.toggle('ui-acik', b); }); this.kutu.classList.toggle('ui-pencere', b); this.k.hidden = !b;
      if (b && this.tz.oyun.sahne.birak) this.tz.oyun.sahne.birak();
    },
    guncelle: function (e) {
      var yeni = e && (!this.e || e.no !== this.e.no), self = this;
      if (!e) { if (this.e) { this.e = null; this.l = []; this.k.replaceChildren(); this.acik(false); } return; }
      this.e = e;
      if (yeni) this.kur();
      this.acik(true);      // öteki pencerenin kapanışı sınıfı silmiş olabilir
      this.l.forEach(function (o, i) { o.tazele(self.e.ogeler[i]); });
      if (yeni) setTimeout(function () { if (self.e && self.e.no === e.no) self.kutu.scrollIntoView({ block: 'nearest' }); }, 250);      // telefonda süreli oyunun düğmeleri ekranın altında kalmasın
      if (yeni) { this.olcekle(); if (!/^(TEXTAREA|INPUT)$/.test((document.activeElement || {}).tagName)) this.k.focus({ preventScroll: true }); }
    },
    olcekle: function () {
      var e = this.e, k = this.kutu, w = k.clientWidth, h = k.clientHeight, boy = e.h + (e.baslik ? 18 : 0), o = Math.min(3, (w - 12) / e.w, (h - 12) / boy), sag = 0, s, d, q;
      // Koyu panelli tuval sohbetin son iki satırını ve defteri örtmesin: üstte Kapat düğmesine, altta sohbete, sağda deftere yer ayrılır
      if (e.arka) {
        s = this.tz.arac.sec('.oy-sohbet', k); d = this.tz.arac.sec('.tz-defter', this.tz.kutu); q = k.getBoundingClientRect(); d = d && d.getBoundingClientRect();
        if (d && d.height && d.top < q.bottom && d.bottom > q.top && d.left > q.left + w / 2) sag = q.right - d.left;
        o = Math.max(o * (w > 500 ? 0.6 : 0.7), Math.min(o, (w - 12 - sag) / e.w, (h - 44 - (h - s.offsetTop - s.offsetHeight) - 2.5 * parseFloat(getComputedStyle(s).fontSize)) / boy));
      }
      this.k.classList.toggle('arka', e.arka); this.k.style.paddingRight = sag + 'px';
      if (o > 0) this.k.style.setProperty('--o', o);
    },
    kur: function () {
      var self = this, e = this.e, p = yap('div', 'ath-pano' + (e.arka ? ' arka' : '')), ic = yap('div', 'ath-ic'), b, x = yap('button', 'ui-kapat');
      this.k.style.setProperty('--w', e.w); this.k.style.setProperty('--h', e.h);
      if (e.baslik) { b = yap('p', 'ath-baslik'); b.textContent = e.baslik; p.appendChild(b); }
      this.l = e.ogeler.map(function (n, i) { return self.oge(n, i); });
      ic.append.apply(ic, this.l.map(function (o) { return o.k; }));
      p.appendChild(ic);
      x.type = 'button'; x.dataset.p = 'ath-kapat';
      if (e.kapanir) { x.innerHTML = 'Kapat<span> (Esc)</span>'; x.addEventListener('click', function () { self.cik(); }); }
      else { x.textContent = 'Esc kapalı: oyunu baştan kur'; x.addEventListener('click', function () { self.tz.yolla({ t: 'sifirla' }); }); }
      this.k.replaceChildren(p, x);
    },
    /** { k, tazele(n) }: n öğenin son hali. */
    oge: function (n, i) {
      var self = this, k, ic, son = 0, bekle = null, dNo, d, f;
      function yaz(n) { if (k.textContent !== n.yazi) k.textContent = n.yazi || ''; }
      function boy(n) { k.style.width = 'calc(var(--o)*' + n.w + 'px)'; k.style.height = 'calc(var(--o)*' + n.h + 'px)'; }
      if (n.tur === 'rect') { k = yap('i', 'ath-kare'); f = function (n) { k.style.background = renk(n.renk, 'panel'); }; boy(n);
      } else if (n.tur === 'key') {
        k = yap('kbd', 'ath-tus'); boy(n); k.textContent = TUS[n.tus.toLowerCase()] || (/^U\+/i.test(n.tus) ? String.fromCharCode(parseInt(n.tus.slice(2), 16)) : n.tus.slice(0, 8));
        f = function (n) { k.classList.toggle('yanik', n.deger > 0); };
      } else if (n.tur === 'button') {
        k = yap('button', 'ath-dugme' + (n.ana ? ' ana' : '')); k.type = 'button'; boy(n); f = yaz;
        k.addEventListener('click', function () { self.yolla({ tur: 'button', id: n.id }); });
      } else if (n.tur === 'link') {
        k = yap('button', 'ath-bag'); k.type = 'button'; k.title = n.kod || ''; f = function (n) { yaz(n); k.style.color = renk(n.renk, 'accent'); };
        k.addEventListener('click', function () { self.yolla({ tur: 'link', no: i }); });
      } else if (n.tur === 'slider') {
        k = yap('label', 'ath-kay'); ic = yap('input'); d = yap('span', 'ath-ad'); var say = yap('span', 'ath-say');
        ic.type = 'range'; ic.min = n.alt; ic.max = n.ust; ic.step = n.adim || 'any'; k.style.width = 'calc(var(--o)*' + n.w + 'px)'; k.append(d, ic, say);
        var goster = function () { var v = Number(ic.value); say.textContent = Math.round(v * 100) / 100; ic.style.setProperty('--d', (n.ust > n.alt ? (v - n.alt) / (n.ust - n.alt) * 100 : 0) + '%'); };
        var git = function () { clearTimeout(bekle); bekle = null; son = performance.now(); self.yolla({ tur: 'slider', id: n.id, deger: Number(ic.value) }); };
        // sürüklerken sık sık, bırakınca bir kez daha gider
        ic.addEventListener('input', function () { goster(); if (performance.now() - son > 120) git(); else if (!bekle) bekle = setTimeout(git, 120); });
        ic.addEventListener('change', function () { goster(); git(); });
        f = function (n) { d.textContent = n.yazi || ''; if (dNo !== (n.dNo || 0)) { dNo = n.dNo || 0; ic.value = n.deger; goster(); } ic.setAttribute('aria-label', n.yazi || n.id); };
      } else { k = yap('span', 'ath-yazi'); f = function (n) { yaz(n); k.style.color = renk(n.renk, 'text'); }; }
      k.style.left = 'calc(var(--o)*' + n.x + 'px)'; k.style.top = 'calc(var(--o)*' + n.y + 'px)';
      if (n.olcek) k.style.fontSize = n.olcek + 'em';
      if (n.yasla === 'c' || n.yasla === 'r') k.style.transform = 'translateX(' + (n.yasla === 'c' ? -50 : -100) + '%)';
      if (n.id) (ic || k).dataset.p = 'ath/' + n.id;
      return { k: k, tazele: f };
    }
  };

  (window.BootEk = window.BootEk || []).push({
    kur: function (tz) { if (!tz.athena) tz.athena = new Tuval(tz); tz.athena.guncelle(null); },
    anlik: function (tz, d) {
      var a = d.athena || {}, b = tz.kutu.querySelector('[data-p="athena"]');
      if (tz.athena) tz.athena.guncelle(a.ekran);
      if (b) { b.setAttribute('aria-pressed', !!a.var_); b.textContent = a.var_ ? 'Athena UI: kurulu' : 'Athena UI: yok'; }
    },
    dugme: function (tz, ad, k) {
      var b;
      if (ad[0] === 'athenaPaket') {
        b = tz.arac.dugme('tz-tetik', ad[1], function () { tz.yolla({ t: 'ek', ad: 'athena', tur: ad[2], id: ad[3], deger: ad[4], hile: true }, true); });
        b.dataset.p = 'athenaPaket/' + ad[3]; k.appendChild(b);
        return true;
      }
      if (ad !== 'athena') return;
      b = tz.arac.dugme('tz-tetik', 'Athena UI: yok', function () { tz.yolla({ t: 'ek', ad: 'athena', degis: true }); });
      b.dataset.p = 'athena'; b.title = 'Oyuncunun istemcisinde Athena UI olsun ya da olmasın'; k.appendChild(b);
      return true;
    }
  });
})();
