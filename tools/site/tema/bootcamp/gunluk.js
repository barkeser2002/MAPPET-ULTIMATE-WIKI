/* Mappet Bootcamp: görev takipçisi, oyuncu günlüğü (J) ve konuşma ekranının görev ile üretim masası parçaları.
   Yerleşim gerçek oyundaki gibidir: takipçi sağ üstte, günlükte solda görevler, sağda fraksiyonlar. */
(function () {
  'use strict';

  var S = window.BootSimge, Konusma = window.BootKonusma;
  function yap(ad, sinif, yazi) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi !== undefined) e.textContent = yazi; return e; }
  function dugme(sinif, yazi, p, f) { var d = yap('button', sinif, yazi); d.type = 'button'; d.dataset.p = p; d.addEventListener('click', f); return d; }

  /** Hedef satırı: "Zombi öldür (1/3)" */
  function satir(h) { return h.kalip.replace('${ad}', h.ad || (h.tur === 'topla' ? S.ad(h.id || '') : h.id === 'mappet:npc' ? 'Mappet NPC' : S.varlikAdi(h.id || '?'))); }
  function yuva(e, renkli, eksik) {
    var y = yap('span', 'gn-yuva' + (eksik ? ' eksik' : '')), i = new Image(), ad = (e.ad || '').replace(/§./g, '') || S.ad(e.id); i.src = S.simge(e.id); i.alt = ad; y.title = ad; y.append(i); if (e.n > 1) y.append(yap('b', '', e.n)); return y;
  }
  /** Görevin kartı: başlık, açıklama, hedefler, ödüller. */
  function kart(g, renkli) {
    var k = yap('div', 'gn-kart'), b = yap('h4'), l = yap('ul'), o;
    b.append(renkli(g.baslik || g.id)); k.append(b);
    if (g.oyku) { o = yap('p'); o.append(renkli(g.oyku)); k.append(o); }
    k.append(yap('h5', '', 'Hedefler'));
    g.hedefler.forEach(function (h) { var s = yap('li', h.tamam ? 'tamam' : ''); s.append('- ', renkli(satir(h))); l.append(s); }); k.append(l);
    if (g.oduller.length) { o = yap('div', 'gn-oduller'); g.oduller.forEach(function (e) { o.append(yuva(e)); }); k.append(yap('h5', '', 'Ödüller'), o); }
    return k;
  }

  // ---- Konuşma ekranı: görevler ----

  Konusma.prototype.gorevCiz = function (g) {
    var self = this, k = yap('div', 'gn-sun'), l = yap('div', 'gn-liste'), i = Math.min(this.gorevNo || 0, g.liste.length - 1), s = g.liste[i], b;
    if (!s) { k.append(yap('p', 'kn-soz', 'Burada sunulabilecek başka görev yok...')); return k; }
    if (!g.tek) {
      g.liste.forEach(function (x, j) { var d = dugme('gn-' + x.durum, '', 'gorevsec/' + x.id, function () { self.gorevNo = j; self.ciz(true); }); d.append(self.s.renkli(x.baslik || x.id)); d.setAttribute('aria-pressed', i === j); l.append(d); });
      k.append(l);
    }
    k.append(kart(s, this.s.renkli));
    b = dugme('gn-eylem', s.durum === 'bitti' ? 'Tamamla' : 'Kabul et', 'gorev/' + s.id, function () { self.s.is({ tur: 'gorev', id: s.id }); }); b.disabled = s.durum === 'suruyor';
    this.eylem = b; return k;
  };

  // ---- Üretim masası ----

  Konusma.prototype.masaCiz = function (m) {
    var self = this, k = yap('div', 'gn-masa'), ad = [], sekme, l = yap('div', 'gn-tarifler'), gor;
    m.tarif.forEach(function (t) { if (t.kategori && ad.indexOf(t.kategori) < 0) ad.push(t.kategori); });
    if (ad.length) {
      ad = ['Tümü'].concat(ad); if (m.tarif.some(function (t) { return !t.kategori; })) ad.push('Diğer');
      if (ad.indexOf(this.masaSekme) < 0) this.masaSekme = 'Tümü';
      sekme = yap('div', 'gn-sekme'); sekme.setAttribute('role', 'tablist');
      ad.forEach(function (x) { var d = dugme('', '', 'masasekme/' + x, function () { self.masaSekme = x; self.ciz(true); }); d.append(self.s.renkli(x)); d.setAttribute('role', 'tab'); d.setAttribute('aria-selected', x === self.masaSekme); sekme.append(d); });
      k.append(sekme);
    } else this.masaSekme = 'Tümü';
    gor = m.tarif.filter(function (t) { return self.masaSekme === 'Tümü' || t.kategori === self.masaSekme || self.masaSekme === 'Diğer' && !t.kategori; });
    if (!gor.some(function (t) { return t.no === self.tarifNo; })) this.tarifNo = gor.length ? gor[0].no : -1;
    gor.forEach(function (t) {
      var d = dugme('gn-tarif', '', 'uretsec/' + t.no, function () { self.tarifNo = t.no; self.ciz(true); }), y = yap('span', 'gn-yazi'), e = yap('span', 'gn-esya');
      y.append(yap('b')); y.firstChild.append(self.s.renkli(t.baslik || '(adsız tarif)')); if (t.aciklama) { y.append(yap('small')); y.lastChild.append(self.s.renkli(t.aciklama)); }
      t.girdi.forEach(function (x) { e.append(yuva(x, 0, x.var_ < x.n)); }); e.append(yap('i', '', '=')); t.cikti.forEach(function (x) { e.append(yuva(x)); });
      d.append(y, e); d.setAttribute('aria-pressed', t.no === self.tarifNo); l.append(d);
    });
    if (!gor.length) l.append(yap('p', 'kn-soz', 'Bu masada sana görünen bir tarif yok.'));
    k.append(l);
    var s = m.tarif.filter(function (t) { return t.no === self.tarifNo; })[0], b = dugme('gn-eylem', '', 'uret', function () { if (s) self.s.is({ tur: 'uret', no: s.no }); });
    b.append(this.s.renkli(m.eylem.trim() || 'Üret')); b.disabled = !s || !s.yeter; this.eylem = b;
    this.tuslar = {}; m.tarif.forEach(function (t) { if (t.tus) self.tuslar[t.tus.toUpperCase()] = t; });
    return k;
  };

  // ---- Takipçi ve günlük ----

  /** s: { renkli, is(iş, ad), degisti(açık mı) } */
  function Gunluk(kutu, s) {
    var self = this;
    this.s = s; this.ben = { gorevler: [], taraflar: [] };
    this.t = yap('div', 'gt'); this.t.setAttribute('aria-live', 'polite'); this.t.setAttribute('aria-label', 'Görev takipçisi'); this.t.hidden = true;
    this.k = yap('div', 'gn'); this.k.hidden = true; this.k.tabIndex = -1; this.k.setAttribute('role', 'dialog'); this.k.setAttribute('aria-label', 'Günlük');
    kutu.append(this.t, this.k);
    this.k.addEventListener('keydown', function (o) { if (o.key === 'Escape' || /^j$/i.test(o.key)) { o.preventDefault(); o.stopPropagation(); self.kapat(); } });
    ['pointerdown', 'wheel', 'click'].forEach(function (t) { self.k.addEventListener(t, function (o) { o.stopPropagation(); }, { passive: true }); });
  }
  Gunluk.prototype = {
    guncelle: function (ben) {
      var g = { gorevler: ben.gorevler || [], taraflar: ben.taraflar || [] }, y = JSON.stringify(g);
      if (y === this.eski) return;
      this.eski = y; this.ben = g; this.takipCiz();
      if (!this.k.hidden) this.ciz();
    },
    takipCiz: function () {
      var self = this, l = this.ben.gorevler.filter(function (g) { return g.gorunur; }).slice(0, 3);      // Mappet en çok 3 görev gösterir
      this.t.hidden = !l.length;
      this.t.replaceChildren.apply(this.t, l.map(function (g) {
        var k = yap('div', g.tamam ? 'tamam' : ''), b = yap('strong'); b.append(self.s.renkli(g.baslik || g.id)); k.append(b);
        g.hedefler.forEach(function (h) { var s = yap('span', h.tamam ? 'tamam' : ''); s.append(self.s.renkli(satir(h))); k.append(s); });
        return k;
      }));
    },
    ac: function () { this.k.hidden = false; this.sor = false; this.ciz(); this.s.degisti(true); this.k.focus({ preventScroll: true }); },
    kapat: function () { var icerde = this.k.contains(document.activeElement); this.k.hidden = true; this.k.replaceChildren(); this.s.degisti(false, icerde); },
    ciz: function () {
      var self = this, l = this.ben.gorevler, i = Math.max(0, l.findIndex(function (g) { return g.id === self.secili; })), g = l[i], ust = yap('header'), sol = yap('div', 'gn-liste'), orta = yap('div', 'gn-orta'), sag = yap('div', 'gn-taraf'), p = document.activeElement && this.k.contains(document.activeElement) && document.activeElement.dataset.p;
      ust.append(yap('strong', '', 'Günlük'), dugme('kn-x', 'Kapat', 'gunluk/kapat', function () { self.kapat(); }));
      sol.append(yap('h5', '', 'Görevler'));
      l.forEach(function (x, j) { var d = dugme('', '', 'gunluk/' + x.id, function () { self.secili = x.id; self.sor = false; self.ciz(); }); d.append(self.s.renkli(x.baslik || x.id)); d.setAttribute('aria-pressed', i === j); sol.append(d); });
      if (!g) orta.append(yap('p', '', 'Etkin göreviniz yok.'));
      else {
        orta.append(kart(g, this.s.renkli));
        var e = yap('label'), c = yap('input'); c.type = 'checkbox'; c.checked = g.gorunur; c.dataset.p = 'gunluk/gorunur'; c.addEventListener('change', function () { self.s.is({ tur: 'gorev', is: 'gorunur', id: g.id, deger: c.checked }); }); e.append(c, 'Görünür'); orta.append(e);
        if (this.sor) {
          var s = yap('div', 'gn-sor'); s.append(yap('p', '', 'Bu görevi bırakmak istediğinize emin misiniz? Görevdeki ilerlemeniz silinir.'), dugme('gn-kirmizi', 'Görevi bırak', 'gunluk/evet', function () { self.sor = false; self.s.is({ tur: 'gorev', is: 'birak', id: g.id }); }), dugme('', 'Vazgeç', 'gunluk/hayir', function () { self.sor = false; self.ciz(); }));
          orta.append(s);
        } else { var b = dugme('', 'Görevi bırak', 'gunluk/birak', function () { self.sor = true; self.ciz(); self.k.querySelector('[data-p="gunluk/hayir"]').focus(); }); b.disabled = !g.iptal; orta.append(b); }
      }
      sag.append(yap('h5', '', 'Fraksiyonlar'));
      this.ben.taraflar.forEach(function (f) {
        var k = yap('div', 'gn-fr'), b = yap('div', 'gn-fr-ust'), c = yap('div', 'gn-cubuk'), a = yap('strong'), n = f.esik.length, once = f.yer > 0 ? f.esik[f.yer - 1].puan : 0, dol = f.yer > 0 && f.yer < n - 1 ? Math.max(0, Math.min(1, (f.puan - once) / (f.esik[f.yer].puan - once))) : 1;
        a.append(self.s.renkli(f.baslik || f.id)); a.style.color = f.renk; b.append(a, yap('span', '', (f.esik[f.yer] || {}).baslik || '')); k.append(b, c, yap('small', '', f.puan));
        f.esik.forEach(function (e, j) { var d = yap('i', j === f.yer ? 'simdi' : ''); d.style.setProperty('--r', e.renk); d.style.setProperty('--d', (j === f.yer ? dol : 0) * 100 + '%'); d.title = e.baslik; c.append(d); });
        sag.append(k);
      });
      this.k.replaceChildren(ust, sol, orta, sag);
      if (p) { p = this.k.querySelector('[data-p="' + p + '"]'); (p || this.k).focus({ preventScroll: true }); }
    }
  };
  window.BootGunluk = Gunluk;
})();
