/* Mappet Bootcamp: düğüm düzenleyicisi. Diyalog, görev zinciri ve olay grafikleri bunu kullanır.

   Veri: { ana: no, dugum: [{ no, tur, x, y, ... }], bag: [[üst, alt], ...] }. Çıkış düğmesi düğümün altında, giriş üstündedir;
   çıkıştan sürükleyip öteki düğüme bırakmak ya da çıkışa, sonra düğüme tıklamak bağlar.
   Tuşlar gerçek düzenleyicideki gibidir: F bağla, U bağı kaldır, M giriş düğümü, C sırala. */
(function () {
  'use strict';

  var P = window.BootMPanel, K = window.Kayit, A = P.arac, yap = A.yap, dugme = A.dugme, NS = 'http://www.w3.org/2000/svg';
  var EN = 150, BOY = 54;

  function kisalt(s, n) { s = String(s || '').replace(/§./g, '').replace(/\s+/g, ' '); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  /** Düğüm türleri: [ad, renk, alanlar, özet] */
  P.DUGUM = {
    tepki: ['Tepki', '#2f8cff', [['metin', 'İçerik', 'metin'], ['morph', 'Morph', 'morph'], ['ses', 'Ses olayı', 'ses'], ['okundu', 'Okundu olarak işaretle', 'evet'], ['isaret', 'İşaretçi', 'yazi', 'boş bırakılabilir', function (g) { return g.okundu; }]], function (g) { return kisalt(g.metin, 44); }],
    yanit: ['Yanıt', '#26b36a', [['metin', 'İçerik', 'metin'], ['renk', 'Renk', 'renk']], function (g) { return kisalt(g.metin, 44); }],
    masa: ['Üretim masası', '#c9873a', [['masa', 'Üretim masası', 'ad', 'crafting']], function (g) { return g.masa; }],
    gorev: ['Görev', '#d8b93c', [['gorev', 'Görev', 'ad', 'quests'], ['atla', 'Tamamlandıysa atla', 'evet']], function (g) { return g.gorev; }],
    zincir: ['Görev zinciri', '#d8b93c', [['zincir', 'Görev zinciri', 'ad', 'chains'], ['kisi', 'Özne', 'yazi']], function (g) { return g.zincir; }],
    kosul: ['Koşul', '#e2525c', [['kosul', 'Koşul', 'kosul'], ['ikili', 'İkili', 'evet']], function (g) { return g.kosul.kip === 'ifade' ? kisalt(g.kosul.ifade, 40) : kisalt((g.kosul.bloklar || []).map(function (b, i) { return P.BLOK.kosul.ozet(b, i); }).join(' '), 40); }],
    komut: ['Komut', '#8a6ff0', [['komut', 'Komut', 'yazi', '/ koymadan yaz'], ['ikili', 'İkili', 'evet']], function (g) { return kisalt(g.komut, 40); }],
    tetik: ['Tetikleyici', '#a55be0', [['tetik', 'Tetikleyiciler', 'tetik'], ['ikili', 'İkili', 'evet']], function (g) { return A.sayi(g.tetik.length); }],
    yorum: ['Yorum', '#8f8f86', [['yazi', 'Yorum', 'metin']], function (g) { return kisalt(g.yazi, 60); }]
  };
  P.ALAN.renk = function (v, a, d) { var i = A.girdi('color', v[a[0]] || '#ffffff', function (y) { v[a[0]] = y; d(); }); return i; };

  /** f: çizileceği yer, v: veri, turler: eklenebilecek düğümler, ayar(form): düğüm seçili değilken görünen genel ayarlar. */
  P.prototype.grafCiz = function (f, v, turler, ayar) {
    var self = this, g = this.graf = this.graf && this.graf.v === v ? this.graf : { v: v, sec: [], x: 0, y: 0, ilk: true }, k = yap('div', 'mp-graf'), ic = yap('div', 'mp-graf-ic'), svg = document.createElementNS(NS, 'svg'), alt = yap('div', 'mp-graf-alt'), form = yap('div', 'mp-graf-form'), kutular = {};
    function bul(no) { return v.dugum.filter(function (d) { return d.no === no; })[0]; }
    function degisti() { self.degisti(); }
    function yenile(odak) { degisti(); self.grafCizYeni(); if (odak) self.odak(odak); }
    this.grafCizYeni = function () {
      var e = f.querySelector('.mp-graf-form'), y = e && g.cizilen === String(g.sec) ? e.scrollTop : 0;
      f.replaceChildren(); self.grafCiz(f, v, turler, ayar);
      if (y) f.querySelector('.mp-graf-form').scrollTop = y;
    };
    g.cizilen = String(g.sec);

    // ---- Araç çubuğu ----
    function islem(yazi, p, tus, f2, kapali) { var d = dugme('', yazi, p, f2); d.disabled = !!kapali; if (tus) { d.append(yap('kbd', '', tus)); } alt.append(d); return d; }
    var son = g.sec[g.sec.length - 1];
    var arti = islem('Düğüm ekle...', 'dugum+', '', function () { g.menu = !g.menu; g.bagla = null; self.grafCizYeni(); self.odak('dugum+'); }); arti.className = 'mp-arti'; arti.setAttribute('aria-expanded', !!g.menu);
    var anali = v.ana !== undefined;      // görev zincirinde giriş düğümü yoktur: üstünde bağ olmayan her görev baştır
    if (anali) islem('Giriş düğümü yap', 'giris-yap', 'M', function () { ISLEM.m(); }, son === undefined);
    islem('Bağla', 'bagla', 'F', function () { ISLEM.f(); }, g.sec.length < 2);
    islem('Bağı kaldır', 'bagsiz', 'U', function () { ISLEM.u(); }, son === undefined);
    islem('Sırala', 'sirala', 'C', function () { ISLEM.c(); }, g.sec.length !== 1);
    islem('Kaldır', 'dugum-sil', 'Del', function () { ISLEM.sil(); }, son === undefined);
    var ISLEM = {
      m: function () { if (son !== undefined && anali) { v.ana = son; yenile('dugum/' + son); } },
      f: function () { if (g.sec.length < 2) return; g.sec.slice(0, -1).map(bul).sort(function (a, b) { return a.x - b.x; }).forEach(function (d) { bagla(son, d.no); }); yenile('dugum/' + son); },
      u: function () {
        if (son === undefined) return;
        if (g.sec.length === 1) v.bag = v.bag.filter(function (b) { return b[0] !== son; });
        else v.bag = v.bag.filter(function (b) { return !(g.sec.indexOf(b[0]) >= 0 && g.sec.indexOf(b[1]) >= 0 && (b[0] === son || b[1] === son && g.sec.length === 2)); });
        yenile('dugum/' + son);
      },
      c: function () { if (g.sec.length !== 1) return; var l = v.bag.filter(function (b) { return b[0] === son; }).sort(function (a, b) { return bul(a[1]).x - bul(b[1]).x; }); v.bag = v.bag.filter(function (b) { return b[0] !== son; }).concat(l); yenile('dugum/' + son); },
      sil: function () {
        if (son === undefined) return;
        v.dugum = v.dugum.filter(function (d) { return g.sec.indexOf(d.no) < 0; }); v.bag = v.bag.filter(function (b) { return g.sec.indexOf(b[0]) < 0 && g.sec.indexOf(b[1]) < 0; });
        if (anali && g.sec.indexOf(v.ana) >= 0) v.ana = null; g.sec = []; yenile('dugum+');
      }
    };
    function bagla(a, b) { if (a !== b && !v.bag.some(function (x) { return x[0] === a && x[1] === b; })) { v.bag.push([a, b]); return true; } return false; }

    // ---- Çizim ----
    if (g.ilk && v.dugum.length) { g.x = -Math.min.apply(null, v.dugum.map(function (d) { return d.x; })) + 14; g.y = -Math.min.apply(null, v.dugum.map(function (d) { return d.y; })) + 14; } g.ilk = false;
    svg.setAttribute('class', 'mp-graf-bag'); svg.setAttribute('aria-hidden', 'true');
    k.append(svg, ic);
    function cizgiler() {
      svg.replaceChildren();
      v.bag.forEach(function (b) {
        var a = bul(b[0]), c = bul(b[1]); if (!a || !c) return;
        var kardes = v.bag.filter(function (x) { return x[0] === b[0]; });
        egri(a.x + EN / 2, a.y + BOY, c.x + EN / 2, c.y, g.sec.indexOf(a.no) >= 0 || g.sec.indexOf(c.no) >= 0 ? 'secili' : '', kardes.length > 1 ? kardes.indexOf(b) + 1 : 0);
      });
      if (g.cekilen) egri(g.cekilen.x1, g.cekilen.y1, g.cekilen.x2, g.cekilen.y2, 'yeni');
    }
    function egri(x1, y1, x2, y2, sinif, no) {
      var p = document.createElementNS(NS, 'path'), u = Math.max(18, Math.abs(y2 - y1) / 2);
      x1 += g.x; x2 += g.x; y1 += g.y; y2 += g.y;
      p.setAttribute('d', 'M' + x1 + ' ' + y1 + 'C' + x1 + ' ' + (y1 + u) + ' ' + x2 + ' ' + (y2 - u) + ' ' + x2 + ' ' + y2); p.setAttribute('class', sinif || ''); svg.append(p);
      if (no) { var t = document.createElementNS(NS, 'text'); t.setAttribute('x', x2); t.setAttribute('y', y2 - 8); t.setAttribute('text-anchor', 'middle'); t.textContent = no; svg.append(t); }
    }
    /** Görünen alandaki ilk boş yer [x, y] ya da null. Dar ekranda biraz sağa taşabilir: grafik o kadar kayar. */
    function bosluk(dolu) {
      for (var tasma = 0; tasma <= 70; tasma += 70) for (var y = 14; y <= k.clientHeight - BOY - 12; y += 23) for (var x = 10; x <= k.clientWidth - EN - 6 + tasma; x += 20) if (!dolu(x - g.x, y - g.y)) return [x - g.x, y - g.y];
      return null;
    }
    /** Grafiği düğüm bütünüyle görünecek kadar kaydırır. */
    function gorunsun(d) { g.x = Math.max(8 - d.x, Math.min(g.x, k.clientWidth - EN - 8 - d.x)); g.y = Math.max(14 - d.y, Math.min(g.y, k.clientHeight - BOY - 20 - d.y)); }
    function gizliVar() { return v.dugum.some(function (d) { return d.y + g.y < -8 || d.y + g.y > k.clientHeight - 20 || d.x + g.x < -EN / 2 || d.x + g.x > k.clientWidth - EN / 2; }); }
    function yerles() { ic.style.transform = 'translate(' + g.x + 'px,' + g.y + 'px)'; k.style.backgroundPosition = g.x + 'px ' + g.y + 'px'; cizgiler(); }
    v.dugum.forEach(function (d) {
      var t = P.DUGUM[d.tur], e = yap('div', 'mp-dugum'), ana = dugme('mp-dugum-ic', '', 'dugum/' + d.no), cik = dugme('mp-cikis', '', 'cikis/' + d.no);
      e.style.left = d.x + 'px'; e.style.top = d.y + 'px'; e.style.setProperty('--r', t[1]);
      e.classList.toggle('secili', g.sec.indexOf(d.no) >= 0); e.classList.toggle('son', d.no === son); e.classList.toggle('mp-ilk', v.ana === d.no); e.classList.toggle('bagliyor', g.bagla === d.no);
      ana.append(yap('b', '', t[0] + (v.ana === d.no ? ' (giriş)' : '')), yap('span', '', t[3](d) || 'boş')); ana.setAttribute('aria-pressed', g.sec.indexOf(d.no) >= 0);
      cik.setAttribute('aria-label', t[0] + ' düğümünün çıkışı: buradan sürükle ya da bas, sonra bağlanacak düğüme bas'); cik.title = 'Çıkış: başka düğüme sürükle';
      e.append(ana, cik); ic.append(e); kutular[d.no] = e; e.dataset.no = d.no;
      cikisKur(cik, d);
      // Klavyeyle gelinen ya da anlatıcının göstereceği düğüm görünür yere kayar
      e.addEventListener('focusin', function (o) { if (o.target.matches(':focus-visible')) { gorunsun(d); yerles(); } });
      e.addEventListener('mp-goster', function () { gorunsun(d); yerles(); });
      ana.addEventListener('click', function (o) { if (g.suruklendi) { g.suruklendi = false; return; } secim(d.no, o.shiftKey || o.ctrlKey || g.coklu); });
      ana.addEventListener('pointerdown', function (o) {
        if (o.button) return;
        var x = o.clientX, y = o.clientY, dx = d.x, dy = d.y, oynadi = false; ana.setPointerCapture(o.pointerId);
        function git(o2) { var a = o2.clientX - x, b = o2.clientY - y; if (!oynadi && Math.hypot(a, b) < 5) return; oynadi = true; d.x = Math.round(dx + a); d.y = Math.round(dy + b); e.style.left = d.x + 'px'; e.style.top = d.y + 'px'; cizgiler(); }
        function bit() { ana.removeEventListener('pointermove', git); g.suruklendi = oynadi; if (oynadi) degisti(); }
        ana.addEventListener('pointermove', git); ana.addEventListener('pointerup', bit, { once: true }); ana.addEventListener('pointercancel', bit, { once: true });
      });
    });
    function secim(no, coklu) {
      if (g.bagla && g.bagla !== no) { bagla(g.bagla, no); g.sec = [no]; g.bagla = null; yenile('dugum/' + no); return; }
      g.bagla = null; g.menu = false;
      if (coklu) { var i = g.sec.indexOf(no); if (i >= 0) g.sec.splice(i, 1); else g.sec.push(no); } else g.sec = [no];
      self.grafCizYeni(); self.odak('dugum/' + no);
    }
    /** Çıkış düğmesi: sürükle bırak ya da bas, sonra hedefe bas. */
    function cikisKur(cik, d) {
      cik.addEventListener('click', function () { if (g.suruklendi) { g.suruklendi = false; return; } g.bagla = g.bagla === d.no ? null : d.no; self.grafCizYeni(); self.odak('cikis/' + d.no); });
      cik.addEventListener('pointerdown', function (o) {
        if (o.button) return; o.stopPropagation();
        var r = k.getBoundingClientRect(), oynadi = false; cik.setPointerCapture(o.pointerId);
        function git(o2) { if (!oynadi && Math.hypot(o2.clientX - o.clientX, o2.clientY - o.clientY) < 5) return; oynadi = true; g.cekilen = { x1: d.x + EN / 2, y1: d.y + BOY, x2: o2.clientX - r.left - g.x, y2: o2.clientY - r.top - g.y }; cizgiler(); }
        function bit(o2) {
          cik.removeEventListener('pointermove', git); g.cekilen = null; g.suruklendi = oynadi;
          if (!oynadi) return;
          var h = document.elementFromPoint(o2.clientX, o2.clientY), n = h && h.closest('.mp-dugum');
          if (n && bagla(d.no, Number(n.dataset.no))) { g.suruklendi = false; g.sec = [d.no]; yenile('dugum/' + d.no); } else cizgiler();
          setTimeout(function () { g.suruklendi = false; }, 0);
        }
        cik.addEventListener('pointermove', git); cik.addEventListener('pointerup', bit, { once: true }); cik.addEventListener('pointercancel', bit, { once: true });
      });
    }
    // Boş yerden sürükleyince grafik kayar
    k.addEventListener('pointerdown', function (o) {
      if (o.button > 1 || o.target.closest('.mp-dugum')) return;
      var x = o.clientX - g.x, y = o.clientY - g.y; k.setPointerCapture(o.pointerId);
      function git(o2) { g.x = o2.clientX - x; g.y = o2.clientY - y; yerles(); }
      k.addEventListener('pointermove', git); function bit(o2) { k.removeEventListener('pointermove', git); if (o2.type === 'pointerup' && Math.hypot(o2.clientX - o.clientX, o2.clientY - o.clientY) < 4 && (g.sec.length || g.bagla || g.menu)) { g.sec = []; g.bagla = null; g.menu = false; self.grafCizYeni(); } } k.addEventListener('pointerup', bit, { once: true }); k.addEventListener('pointercancel', bit, { once: true });
    });
    k.addEventListener('wheel', function (o) { o.preventDefault(); g.x -= o.deltaX; g.y -= o.deltaY; yerles(); }, { passive: false });
    // scrollIntoView kutunun kendisini kaydırır: aynı kaymayı grafiğe çevir, yoksa bağlar ve imleç yanlış yere düşer
    k.addEventListener('scroll', function () { if (!k.scrollTop && !k.scrollLeft) return; g.x -= k.scrollLeft; g.y -= k.scrollTop; k.scrollTop = k.scrollLeft = 0; yerles(); });
    k.addEventListener('keydown', function (o) {
      if (o.ctrlKey || o.metaKey || o.altKey) return;
      var t = { f: 'f', u: 'u', m: 'm', c: 'c', Delete: 'sil' }[o.key.length === 1 ? o.key.toLowerCase() : o.key];
      if (t) { o.preventDefault(); o.stopPropagation(); ISLEM[t](); return; }
      var y = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[o.key], d = y && son !== undefined && bul(son);
      if (d) { o.preventDefault(); d.x += y[0]; d.y += y[1]; kutular[son].style.left = d.x + 'px'; kutular[son].style.top = d.y + 'px'; cizgiler(); degisti(); }
    });

    // ---- Seçilenin formu ya da düğüm menüsü ----
    if (g.menu) {
      form.append(yap('h3', '', 'Düğüm ekle'));
      var m = yap('div', 'mp-turler');
      turler.forEach(function (t) {
        m.append(dugme('', P.DUGUM[t][0], 'dugumtur/' + t, function () {
          var alt_ = v.dugum.reduce(function (e, d) { return !e || d.y > e.y || d.y === e.y && d.x < e.x ? d : e; }, null), ust = son !== undefined && bul(son) || alt_, no = v.dugum.reduce(function (e, d) { return Math.max(e, d.no); }, 0) + 1, y = ust ? ust.y + 92 : 12 - g.y, x = ust ? ust.x : 14 - g.x;
          var dolu = function (x, y) { return v.dugum.some(function (d) { return Math.abs(d.x - x) < EN + 6 && Math.abs(d.y - y) < BOY + 14; }); }, bos = son === undefined && v.dugum.length && bosluk(dolu);
          if (bos && y + g.y > k.clientHeight - BOY - 12) { x = bos[0]; y = bos[1]; }      // en alta koymak üsttekileri gözden kaçıracaksa
          while (dolu(x, y)) x += EN + 14;
          v.dugum.push(Object.assign({ no: no, tur: t, x: x, y: y }, K.kopya(K.DUGUM[t]))); g.sec = [no]; g.menu = false;
          gorunsun({ x: x, y: y });
          yenile('alan/' + (P.DUGUM[t][2][0] || [''])[0]);
        }));
      });
      form.append(m);
    } else if (son !== undefined && bul(son)) {
      var d = bul(son), ozet = kutular[son].querySelector('span');
      form.append(yap('h3', '', P.DUGUM[d.tur][0]));
      this.formCiz(form, P.DUGUM[d.tur][2], d, null, function () { ozet.textContent = P.DUGUM[d.tur][3](d) || 'boş'; });
    } else form.append(yap('p', 'mp-bos', !v.dugum.length ? 'Başlamak için "Düğüm ekle..." düğmesine bas.' : anali && v.ana === null ? 'Giriş düğümünü işaretlemelisiniz!' : 'Düzenlemek için bir düğüme bas. Shift ile birden çok düğüm seçilir.'));
    if (ayar && !g.menu && son === undefined) ayar.call(this, form);
    if (anali && v.dugum.length && (v.ana === null || !bul(v.ana))) k.append(yap('p', 'mp-graf-uyari', 'Giriş düğümünü işaretlemelisiniz!'));
    f.append(alt, k, form); yerles();
    if (g.bagla) k.append(yap('p', 'mp-graf-uyari', 'Şimdi bağlanacak düğüme bas.' + (gizliVar() ? ' Görünmüyorsa boş yerden tutup kaydır.' : '')));
  };

  P.FORM.dialogues = {
    ilk: K.diyalog,
    ciz: function (f, v) {
      this.grafCiz(f, v, ['tepki', 'yanit', 'masa', 'zincir', 'gorev', 'kosul', 'komut', 'tetik', 'yorum'], function (form) {
        form.append(yap('h3', '', 'Diyalog ayarları'));
        this.formCiz(form, [['kapanir', 'Kapatılabilir', 'evet'], ['kapanis', 'Kapanış tetikleyicisi', 'tetik']], v);
      });
    }
  };
  P.TETIK.dialogue = ['Diyalog', { ad: '' }, [['ad', 'Diyalog', 'ad', 'dialogues']]];
})();
