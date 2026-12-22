/* Mappet Bootcamp: savaş ve tuş derslerinin ekran tarafı. Kuralların hepsi savas.js içindedir (Web Worker).

   "kontrol" listesine yazılabilen düğmeler (ortam):
     ["fonk", "basildi", "Kapı düğmesine bas"]     scriptteki fonksiyonu sen çalıştırırsın
     ["kisi", "Ece", "gir", "Ece içeri girsin"]    aynı şey, başka bir oyuncu adına
     ["soyle", "Ece", "!kabul", "Ece kabul etsin"] ["saldir", "zombie", 4, "Zombi vursun"] ["acit", "fall", 5, "Yüksekten düş"] (vuranı olmayan hasar)
     ["vurAd", "zombie", "Zombiye vur"] (türü ya da adı; elindekiyle)
     ["cik", "Ece", "Ece çıksın"] ["gir", "Ece", "Ece dönsün"] ["kapat", 5, "Sunucuyu yeniden aç"] (5: kapalı kaldığı saniye) ["sonra", 100, "5 saniye geç"] (tick)
     ["git", x, z, "Zombiye yaklaş"] ["geri", x, z, "Kaç"] (yüzü dönük, geri geri) ["bak", yön, eğim, "Kafasına nişan al"] ["el", 0, "Anahtarı eline al"] (hızlı çubuğun gözü) ["tus", "R", "Atıl"] (basılı tutulabilir) ["tusDurum"] (bypass açık mı)
   "gorus": 1 ile birlikte "yandan": true: Görüş düğmesinin arkadan bakışı sağ yandan olur, uçan mermi oyuncunun arkasında kalmaz.
   "hasarSayisi": true vuruşların üstünde sayı uçurur; sayılmayan vuruş gri, iptal edilen mavi yazılır. */
(function () {
  'use strict';

  var Tuslar = window.Tuslar, S3 = window.BootSahne3b && window.BootSahne3b.prototype, sayiAcik = false, yanAcik = false;
  function az(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }

  // ---- Uçan hasar sayıları ----

  if (S3) {
    var eskiOlay = S3.olay, eskiYazi = S3.etiketler;
    S3.olay = function (e) {
      if (sayiAcik && (e.t === 'hasar' || e.t === 'hasaryok') && this.d) {
        var y = this.yer[e.kim], ben = e.kim === this.d.ben.uuid, l = this.hasarSayi = this.hasarSayi || [];
        if (y || ben) l.push({ kim: e.kim, x: y ? y.x1 : 0, y: y ? y.y1 : 0, z: y ? y.z1 : 0, ben: ben, t: performance.now(),
          yazi: e.t === 'hasar' ? '-' + az(e.n) : e.neden === 'iptal' ? 'iptal' : e.neden === 'sure' ? 'sayılmadı' : '0', renk: e.t === 'hasar' ? e.n ? '#ff7a66' : '#d7d9d0' : e.neden === 'iptal' ? '#7cc8ff' : '#b9bcb0' });
        if (l.length > 24) l.shift();
      }
      if (e.t === 'hasaryok') { this.uyan(); return; }
      eskiOlay.call(this, e);
    };
    S3.etiketler = function (l, t) {
      eskiYazi.call(this, l, t);
      var c = this.c, self = this, kalan = (this.hasarSayi || []).filter(function (s) { return t - s.t < 1300; });
      this.hasarSayi = kalan;
      if (!kalan.length) return;
      this.hareketli = true;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      // En yeni sayı hedefin üstünde doğar, aynı hedefin eskileri onun üstüne itilir: hiçbiri ötekini örtmez.
      var ust = {};
      kalan.slice().reverse().forEach(function (s) {
        var a = (t - s.t) / 1300, p = s.ben ? { x: 0.5, y: 0.66, uzak: 4 } : self.o.ekran(s.x, s.y + 2.1, s.z), b;
        if (!p || p.uzak > 30) return;
        b = Math.max(18, Math.min(32, 150 / p.uzak));
        c.font = Math.round(b) + 'px "Jersey 10", ui-monospace, monospace'; c.globalAlpha = a < 0.65 ? 1 : (1 - a) / 0.35;
        var x = p.x * self.w, y = p.y * self.h - (self.az ? 0.3 : a) * 38;
        if (ust[s.kim] !== undefined) y = Math.min(y, ust[s.kim] - b * 0.95);
        ust[s.kim] = y;
        c.lineWidth = 4; c.strokeStyle = 'rgba(16,17,13,.85)'; c.strokeText(s.yazi, x, y); c.fillStyle = s.renk; c.fillText(s.yazi, x, y);
      });
      c.globalAlpha = 1;
    };
  }

  // ---- Yandan görüş ----

  // Atış yönü düz kalsın: kamera açılışta varlıklara dönmez.
  if (S3) { var eskiBak = S3.bakYone; S3.bakYone = function () { if (!yanAcik) eskiBak.apply(this, arguments); }; }
  /** Kamera oyuncunun sağına ve biraz gerisine çekilir, atış yoluna çapraz bakar. Arada blok varsa önünde, görüşün sağını duvar ya da yaprak kapatıyorsa daha yakında durur. */
  function yandan(s) {
    if (s.o.yandan_) return;
    var eski = s.o.ciz; s.o.yandan_ = true;
    s.o.ciz = function (g) {
      var b = s.d && s.d.ben, k = g.kamera, e = s.sonKam;
      if (yanAcik && b && e && s.uzak === 1 && !s.yonetici && !s.s.seyir) {
        var a = s.yon * Math.PI / 180, bx = -Math.sin(a), bz = Math.cos(a), d = [-bz * 4.6 - bx * 2.6, 1.5, bx * 4.6 - bz * 2.6], u = 0, acik = 0;
        var yakin = [1, 2, 3].reduce(function (l, n) { return l.concat([-12, 22].map(function (r) { r = (s.yon + r) * Math.PI / 180; return [-Math.sin(r) * n, Math.cos(r) * n]; })); }, []);
        var dolu = function (i, x, z) { return s.o.blok(g.bloklar, Math.floor(e[0] + d[0] * i + x), Math.floor(e[1] + d[1] * i), Math.floor(e[2] + d[2] * i + z)); };
        while (u < 1 && !dolu(u + 0.08, 0, 0)) { u += 0.05; if (!yakin.some(function (n) { return dolu(u, n[0], n[1]); })) acik = u; }
        if (acik > 0.4) u = acik;
        k.x = e[0] + d[0] * u; k.y = e[1] + d[1] * u; k.z = e[2] + d[2] * u; k.yon = s.yon - 32; k.egim = s.egim * 0.4 + 12;
        s.kx = k.x; s.kz = k.z;
      }
      return eski.call(this, g);
    };
  }

  // ---- Tuşlar ----

  function savas(tz) { return tz.oyun.d && tz.oyun.d.savas; }
  /** Oyuna bir iş yollar. Scripti çalıştırabilecek işlerle editördeki kod da gider: değişmişse önce o yüklenir (isci.js, yeniKod). */
  function isYolla(tz, is, o) {
    var kodlu = !tz.panelli && !/^(sonra|geri)$/.test(is);
    tz.yolla(Object.assign({ t: 'ek', ad: 'savas', is: is, kod: kodlu ? tz.ed.deger() : null }, o), kodlu);
  }
  function tus(tz, kod, basili) {
    var i = { tur: 'tus', kod: kod, basili: basili ? 1 : 0 };
    if (tz.panelli) tz.is(i, 'tus:' + Tuslar.ad(kod) + (basili ? '' : ':birak')); else isYolla(tz, 'tus', { tus: kod, basili: i.basili });
  }
  /** Klavye: yalnız oyun ekranı odaktayken, yani sohbet ve panel kapalıyken. */
  function klavye(tz) {
    var basili = {};
    function birak() { for (var k in basili) tus(tz, Number(k), false); basili = {}; }
    function dinle(o) {
      var s = tz.oyun.sahne, v = savas(tz), kod = Tuslar.olaydan(o);
      if (!v || !kod || o.target !== s.t || o.altKey || o.ctrlKey || o.metaKey) return;
      var atanmis = v.tuslar.some(function (t) { return t.tus === kod; }), yut = v.bypass && atanmis;
      if (o.type === 'keydown' && !o.repeat) { basili[kod] = 1; if (s.basladi) s.basladi(); tus(tz, kod, true); }
      if (o.type === 'keyup' && basili[kod]) { delete basili[kod]; tus(tz, kod, false); }
      // Mappet'in ele aldığı tuş Minecraft'ın işini yapmaz: W yürütmez, 1 eşya seçmez.
      if (yut) o.stopPropagation();
      if (yut || atanmis || kod === 16 || kod === 18 || kod === 33) o.preventDefault();
    }
    tz.kutu.addEventListener('keydown', dinle, true); tz.kutu.addEventListener('keyup', dinle, true);
    tz.kutu.addEventListener('blur', function (o) { if (o.target === tz.oyun.sahne.t) birak(); }, true);
  }
  function tusDugmesi(tz, ad, yazi) {
    var a = tz.arac, d = a.dugme('tz-tetik sv-tus', ''), kod = Tuslar.kod(ad), basili = false, son = 0;
    d.append(a.yap('kbd', '', ad), yazi || ''); d.dataset.p = 'tus/' + ad; d.setAttribute('aria-label', ad + ' tuşu' + (yazi ? ': ' + yazi : ''));
    function bas() { if (basili) return; basili = true; d.classList.add('basili'); if (tz.mp && tz.mp.acik) tz.mp.kapat(); tus(tz, kod, true); }
    function birak() { if (!basili) return; basili = false; son = performance.now(); d.classList.remove('basili'); tus(tz, kod, false); }
    d.addEventListener('pointerdown', function (o) { if (o.button) return; try { d.setPointerCapture(o.pointerId); } catch (e) { } bas(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { d.addEventListener(t, birak); });
    d.addEventListener('keydown', function (o) { if ((o.key === ' ' || o.key === 'Enter') && !o.repeat) { o.preventDefault(); bas(); } });
    d.addEventListener('keyup', function (o) { if (o.key === ' ' || o.key === 'Enter') { o.preventDefault(); birak(); } });
    d.addEventListener('blur', birak); d.addEventListener('contextmenu', function (o) { o.preventDefault(); });
    d.addEventListener('click', function () { if (basili || performance.now() - son < 400) return; bas(); setTimeout(birak, 120); });      // ekran okuyucu ve canlı ders
    return d;
  }

  // ---- Düğmeler ----

  function dugme(tz, ad, k) {
    if (!Array.isArray(ad)) return;
    var a = tz.arac, n = ad[0], son = ad[ad.length - 1], d;
    function yolla(is, o) { return function () { if (tz.mp && tz.mp.acik) tz.mp.kapat(); isYolla(tz, is, o); }; }
    if (n === 'tus') { k.appendChild(tusDugmesi(tz, ad[1], ad[2])); return true; }
    if (n === 'tusDurum') { tz.tusDurum = a.yap('span', 'sv-durum'); tz.tusDurum.setAttribute('role', 'status'); k.appendChild(tz.tusDurum); durumYaz(tz); return true; }
    var f = {
      fonk: function () { return function () { tz.olay({ tur: 'fonk', fonksiyon: ad[1] }); }; }, kisi: function () { return yolla('fonk', { kim: ad[1], fonksiyon: ad[2] }); }, soyle: function () { return yolla('soyle', { kim: ad[1], yazi: ad[2] }); },
      acit: function () { return yolla('acit', { tur: ad[1], n: ad[2] }); }, vurAd: function () { return function () { if (tz.oyun.sahne.salla) tz.oyun.sahne.salla(); isYolla(tz, 'vurAd', { hedef: ad[1] }); }; },
      saldir: function () { return yolla('saldir', { tur: ad[1], n: ad[2] }); }, cik: function () { return yolla('cik', { kim: ad[1] }); }, gir: function () { return yolla('gir', { kim: ad[1] }); }, kapat: function () { return yolla('kapat', { sn: ad[1] }); },
      el: function () { return function () { tz.isci.postMessage({ t: 'ayar', ad: 'secili', deger: ad[1] }); }; },
      bak: function () { return function () { var s = tz.oyun.sahne; s.donus = null; s.yon = ad[1]; s.egim = ad[2]; s.bildir(true); s.uyan(); }; },
      sonra: function () { return yolla('sonra', { tick: ad[1] }); }, geri: function () { return yolla('geri', { x: ad[1], z: ad[2] }); },
      git: function () { return function () { if (tz.mp && tz.mp.acik) tz.mp.kapat(); tz.yolla({ t: 'git', x: ad[1], z: ad[2] }); }; }
    }[n];
    if (!f) return;
    d = a.dugme(n === 'fonk' || n === 'saldir' || n === 'vurAd' ? 'tz-tetik' : '', son, f()); d.dataset.p = ad.slice(0, -1).join('/'); k.appendChild(d);
    return true;
  }
  function durumYaz(tz) {
    var v = savas(tz), y;
    if (!tz.tusDurum || !v) return;
    y = 'Bypass ' + (v.bypass ? 'açık' : 'kapalı') + (v.tuslar.length ? ' · Tuşlar: ' + v.tuslar.map(function (t) { return Tuslar.ad(t.tus); }).join(', ') : ' · Tuş yok');
    if (tz.tusDurum.textContent !== y) { tz.tusDurum.textContent = y; tz.tusDurum.classList.toggle('acik', v.bypass); }
  }

  (window.BootEk = window.BootEk || []).push({
    kur: function (tz, adim) { sayiAcik = !!(adim.ortam || {}).hasarSayisi; yanAcik = !!(adim.ortam || {}).yandan; tz.tusDurum = null; if (!tz.savasKlavye) { tz.savasKlavye = true; klavye(tz); } },
    anlik: function (tz) { if (yanAcik && S3 && tz.oyun.sahne instanceof window.BootSahne3b && tz.oyun.sahne.o) yandan(tz.oyun.sahne); durumYaz(tz); },
    olay: function (tz, e) {
      // setHotkey sunucu ayarlarını değiştirir: panelde de görünsün.
      if (e.t === 'tuslar' && tz.panelli) { var temiz = tz.mp && !tz.mp.degismis(); tz.kurulum.hotkeys = e.liste; if (temiz) tz.mp.temiz = tz.mp.yazi(); }
    },
    // Gerçek hasar açıkken vuruş savas.js'in sırasından geçer: iptal edilen vuruş savurmaz da.
    tikla: function (tz, b, n) {
      if (b !== 0 || !n || !n.varlik || !((tz.adim || {}).ortam || {}).gercekHasar) return;
      isYolla(tz, 'vur', { uuid: n.varlik }); return true;
    },
    dugme: dugme
  });
})();
