/* Mappet Bootcamp: Güvenlik paneli, sunucu klasörü ile konsolu ve /mp profile tablosu.

   Kurallar guvenlik.js, sunucu.js ve olcum.js içindedir; burada yalnız çizilir.
   Kontrol düğmeleri: "sunucu" (klasör ve konsol ekranı, ac: sunucu da olur), "goz:Can" (Can'ın gördüğü panel), "kalabalik:11".
   İzler: "goz:Can" ya da panel açılmadıysa "goz:Can:hayir"; sunucu işleri sunucu.js'teki adlarıyla. */
(function () {
  'use strict';

  var P = window.BootMPanel, A = P.arac, yap = A.yap, dugme = A.dugme, girdi = A.girdi, secmeli = A.secmeli, G = window.Guvenlik, S = window.Sunucu, K = window.Kayit;

  function ben(v) { return v.guvenlik.ben || 'Kaptan'; }
  function anahtar(yazi, acik, p, degis, kapali) {
    var l = yap('label', 'mp-anahtar'), i = yap('input'); i.type = 'checkbox'; i.checked = acik; i.dataset.p = p; i.disabled = !!kapali;
    i.addEventListener('change', function () { degis(i.checked); }); l.append(i, yazi); return l;
  }
  function satirlar(f, l) { l.forEach(function (x) { f.append(yap('p', '', x)); }); }

  // ---- Güvenlik ----

  var SEKME = ['Genel bakış', 'Kullanıcılar', 'Yetkiler', 'Denetim', 'Sağlık', 'Kılavuz'];

  function taslak(self) { var g = self.v.guvenlik; return self.gTaslak = self.gTaslak || { acik: g.acik, kisiler: K.kopya(g.kisiler) }; }
  function taslakDegisti(self) { var t = self.gTaslak, g = self.v.guvenlik; return !!t && JSON.stringify([t.acik, t.kisiler]) !== JSON.stringify([g.acik, g.kisiler]); }
  function rozet(g, u) {
    var l = [];
    if (g.sahip && g.sahip.toLowerCase() === u.ad.toLowerCase()) l.push('SAHİP');
    if (u.kara) l.push('KARA LİSTE');
    if (u.izin.indexOf('all_access') >= 0) l.push('TAM'); else if (u.izin.indexOf('admin') >= 0) l.push('YÖNETİCİ'); else if (u.izin.indexOf('security_view_audit') >= 0 || u.izin.indexOf('logs') >= 0) l.push('DENETİM');
    return u.ad + (l.length ? ' [' + l.join(' | ') + ']' : '');
  }
  function guvenlikKaydet(self) {
    var g = self.v.guvenlik, t = taslak(self), d = taslakDegisti(self);
    if (d) {
      if (g.acik !== t.acik) G.yaz(self.v, ben(self.v), t.acik ? 'Enabled security mode.' : 'Disabled security mode.');
      if (JSON.stringify(g.kisiler) !== JSON.stringify(t.kisiler)) G.yaz(self.v, ben(self.v), 'Updated security users or flags.');
      g.acik = t.acik; g.kisiler = K.kopya(t.kisiler); self.gTaslak = null;
    }
    self.ciz(); P.prototype.kaydet.call(self, true);
    self.bildir(d ? 'Güvenlik kaydedildi' : 'Kaydedilecek değişiklik yok');
  }

  P.BOLUM_CIZ.security = function (ic) {
    var self = this, v = this.v, g = v.guvenlik, kim, t, no, ust, f, eski = this.k.querySelector('.mp-ust [data-p="kaydet"]');
    if (!g) { ic.className = 'mp-ic mp-tanit'; ic.append(yap('p', '', 'Kim neyi düzenleyebilir.')); return; }
    kim = this.goz || ben(v); t = this.goz ? g : taslak(this);
    function yetki(x) { return G.yetkisi(v, kim, x); }
    var girer = yetki('security_access'), hak = G.sahipMi(v, kim) || !g.acik || !g.sahip || yetki('admin'), yonetir = !this.goz && hak;
    no = this.gSekme || 0; if (!girer && no > 0 && no < 4) no = 0;
    ic.className = 'mp-ic mp-tek mp-guv';
    if (eski) { var yeni = dugme('mp-kaydet', 'Güvenlik değişikliklerini kaydet', 'guvenlik/kaydet', function () { guvenlikKaydet(self); }); yeni.disabled = !yonetir; eski.replaceWith(yeni); }
    ust = yap('div', 'mp-sekmeler'); ust.setAttribute('role', 'tablist');
    SEKME.forEach(function (ad, i) {
      if (!girer && i > 0 && i < 4) return;
      var d = dugme('', ad, 'sekme/' + i, function () { self.gSekme = i; self.ciz(); self.odak('sekme/' + i); self.s.is(null, 'guvenliksekme:' + i); });
      d.setAttribute('role', 'tab'); d.setAttribute('aria-selected', i === no); ust.append(d);
    });
    f = yap('div', 'mp-guvic'); ic.append(ust, f);
    function degis() { self.ciz(); }
    [genel, kisiler, yetkiler, denetim, saglik, kilavuz][no]();
    ust.scrollLeft = Math.max(0, (ust.querySelector('[aria-selected="true"]') || ust).offsetLeft - 60);

    function bas(y) { f.append(yap('h3', '', y)); }
    function genel() {
      f.append(anahtar('Güvenlik modu', t.acik, 'guvenlik/mod', function (y) { t.acik = y; degis(); }, !yonetir));
      bas('Şu anki durum');
      satirlar(f, ['Durum: ' + (g.acik ? 'Etkin' : 'Devre dışı'), 'Erişim: ' + (G.sahipMi(v, kim) ? 'Sahip' : hak ? 'Kullanıcı yönetimi' : yetki('security_view_audit') ? 'Denetim erişimi' : girer ? 'Güvenlik erişimi' : 'Salt okunur')]);
      bas('Sahiplik'); satirlar(f, ['Sahip: ' + (g.sahip || 'Ayarlanmamış')]);
      bas('Dosyalar'); satirlar(f, ['Yapılandırma: config/mappet_security.json', 'Denetim dosyaları: logs/mappet-security/<oyuncu>/<tarih>.log (sunucuda)']);
    }
    function liste(kap) {
      var l = yap('div', 'mp-liste');
      t.kisiler.forEach(function (u) { var d = dugme('', rozet(g, u), 'kisi/' + u.ad, function () { self.gKisi = u.ad; self.ciz(); self.odak('kisi/' + u.ad); }); d.setAttribute('aria-pressed', self.gKisi === u.ad); l.append(d); });
      if (!t.kisiler.length) l.append(yap('p', 'mp-bos', 'Henüz güvenlik kullanıcısı tanımlanmadı.'));
      kap.append(l);
    }
    function secili() { return t.kisiler.filter(function (u) { return u.ad === self.gKisi; })[0]; }
    function ikili() { var k = yap('div', 'mp-guviki'), sol = yap('div'), sag = yap('div', 'mp-guvsag'); k.append(sol, sag); f.append(k); return [sol, sag]; }
    function ekleSil(sol) {
      var e = yap('div', 'mp-ekle'), form;
      e.append(dugme('mp-arti', 'Güvenlik kullanıcısı ekle', 'kisi+', function () {
        form = yap('form', 'mp-sor'); var i = girdi('text', '', function () { }), l = yap('label', '', 'Oyuncunun adı'), tm = dugme('mp-tamam', 'Tamam', 'kisi/tamam');
        i.dataset.p = 'kisi/ad'; l.append(i); tm.type = 'submit'; form.append(l, tm, dugme('', 'Vazgeç', 'kisi/vazgec', degis));
        form.addEventListener('submit', function (o) {
          o.preventDefault(); var ad = i.value.trim(); if (!ad) return;
          if (!t.kisiler.some(function (u) { return u.ad.toLowerCase() === ad.toLowerCase(); })) t.kisiler.push({ ad: ad, izin: ['dashboard'], kara: false, not: '' });
          self.gKisi = ad; degis();
        });
        e.replaceChildren(form); i.focus();
      }));
      var u = secili();
      if (u) e.append(dugme('', 'Seçili kullanıcıyı kaldır', 'kisi/sil', function () { t.kisiler = t.kisiler.filter(function (x) { return x !== u; }); self.gKisi = null; degis(); }));
      if (yonetir) sol.append(e);
    }
    function kisiler() {
      var k = ikili(), u = secili(); liste(k[0]); ekleSil(k[0]);
      if (!u) { k[1].append(yap('p', 'mp-bos', 'Kullanıcı seçilmedi.')); return; }
      k[1].append(yap('h3', '', 'Seçili kullanıcının ayrıntıları'));
      satirlar(k[1], ['Ad: ' + u.ad, 'Kara listede: ' + (u.kara ? 'Evet' : 'Hayır'), 'Verilen yetkiler: ' + (u.izin.map(function (x) { return G.AD[x] || x; }).join(', ') || 'Yok'), 'Notlar: ' + (u.not || '(boş)')]);
    }
    function yetkiler() {
      var k = ikili(), u = secili(), kilit; liste(k[0]); ekleSil(k[0]); k = k[1];
      if (!u) { k.append(yap('p', 'mp-bos', 'Yetkileri düzenlemek için soldan bir kullanıcı seçin.')); return; }
      kilit = !yonetir || !!g.sahip && g.sahip.toLowerCase() === u.ad.toLowerCase();
      k.append(yap('h3', '', 'Yetkileri düzenlenen kullanıcı: ' + rozet(g, u)));
      if (kilit) k.append(yap('p', 'mp-bos', 'Bu kullanıcı burada salt okunur. Sahip ve yönetilemeyen kullanıcılar bu panelden düzenlenemez.'));
      var h = yap('div', 'mp-turler');
      [['Hazır ayar: yönetici', 'admin'], ['Hazır ayar: içerik düzenleyiciler', 'content'], ['Hazır ayar: yalnızca denetim', 'audit'], ['Tüm özel yetkileri temizle', 'clear']].forEach(function (x) { var d = dugme('', x[0], 'hazir/' + x[1], function () { G.hazirAyar(u, x[1]); degis(); self.odak('hazir/' + x[1]); }); d.disabled = kilit; h.append(d); });
      k.append(h, anahtar('Panele erişimi engelle (kara liste)', u.kara, 'kara', function (y) { u.kara = y; degis(); self.odak('kara'); }, kilit));
      G.GRUP.forEach(function (gr) {
        var b = yap('fieldset', 'mp-yetki'); b.append(yap('legend', '', gr[0]));
        gr[1].forEach(function (x) { b.append(anahtar(G.AD[x], u.izin.indexOf(x) >= 0, 'yetki/' + x, function (y) { var yer = ic.scrollTop; G.cevir(u, x, y); self.ciz(); self.k.querySelector('.mp-guv').scrollTop = yer; self.odak('yetki/' + x); }, kilit)); });
        k.append(b);
      });
    }
    function denetim() {
      if (!yetki('security_view_audit')) { f.append(yap('p', 'mp-bos', 'Denetim sekmesine erişiminiz yok.')); return; }
      var kap = yap('div', 'mp-logliste mp-denetim'), su = yap('div', 'mp-denetimsuz');
      var s = self.gSuz = self.gSuz || { duzey: 'hepsi', ara: '' };
      function ciz() {
        var l = g.denetim.filter(function (x) { return (s.duzey === 'hepsi' || (s.duzey === 'red' ? /^Denied: /.test(x.ne) : !/^(Denied: |Opened )/.test(x.ne))) && (!s.ara || (x.kim + ' ' + x.ne).toLowerCase().indexOf(s.ara.toLowerCase()) >= 0); }).reverse();
        kap.replaceChildren.apply(kap, l.map(function (x) { var p = yap('p', /^Denied: /.test(x.ne) ? 'ERROR' : ''); p.append(yap('span', '', '[' + x.saat + ']'), yap('b', '', x.kim), yap('span', 'yazi', x.ne)); return p; }));
        if (!l.length) kap.append(yap('p', 'mp-bos', 'Geçerli filtrelerle eşleşen denetim kaydı yok.'));
      }
      var sc = secmeli([['hepsi', 'Tüm seviyeler'], ['red', 'Yalnızca reddedilenler'], ['degisen', 'Yalnızca değişiklikler']], s.duzey, function (y) { s.duzey = y; ciz(); self.s.is(null, 'denetimsuz:' + y); }), ar = girdi('text', s.ara, function (y) { s.ara = y; ciz(); });
      sc.dataset.p = 'denetim/duzey'; sc.setAttribute('aria-label', 'Seviye'); ar.dataset.p = 'denetim/ara'; ar.placeholder = 'Denetim kaydında metin bul'; ar.setAttribute('aria-label', 'Denetim kaydında metin bul');
      su.append(sc, ar); f.append(su, kap); ciz();
    }
    function saglik() {
      var u = [];
      satirlar(f, ['Güvenlik etkin: ' + (g.acik ? 'Evet' : 'Hayır'), 'Sahip tanımlı: ' + (g.sahip ? 'Evet' : 'Hayır'), 'Tanımlı kullanıcı sayısı: ' + g.kisiler.length, 'Denetim kaydı sayısı: ' + g.denetim.length]);
      if (!g.acik) u.push('Güvenlik modu devre dışı.');
      if (!g.sahip) u.push('Sahip tanımlı değil. Yapılandırmada OwnerUUID değerini ayarlayın.');
      g.kisiler.forEach(function (x) { if (x.kara && x.izin.indexOf('dashboard') >= 0) u.push(x.ad + ' kullanıcısı kara listede ama hâlâ panel yetkisine sahip.'); });
      bas('Uyarılar'); satirlar(f, u.length ? u : ['Acil bir sorun bulunmadı.']);
    }
    function kilavuz() {
      bas('Hızlı güvenlik kurulumu');
      var l = yap('ol'); ['Güvenlik modunu buradan açın ve kaydedin.', 'Sahibi sunucu konsolunda atayın: /mp security owner <oyuncu>', 'İzin verilen oyuncuları Kullanıcılar sekmesinden ekleyin.', 'Yetkiler sekmesinden bir hazır ayar ya da menü menü özel yetkiler verin.', 'Kayıtları ve reddedilen erişim denemelerini Denetim sekmesinden inceleyin.'].forEach(function (x) { l.append(yap('li', '', x)); });
      f.append(l);
    }
  };

  // ---- Panele giren kim, sunucu açık mı ----

  var IZIN = { settings: 'settings', security: null };       // bölüm -> izin; yazılmayanın izni kendi adıdır
  function soyle(self, y) { if (self.tz) self.tz.oyun.satir(y, 'sistem'); }
  function kapaliMi(v) { var s = v.sunucu && v.sunucu[S.ana(v)]; return !!s && !s.acik; }
  var ac = P.prototype.ac, kur = P.prototype.kur, kaydet = P.prototype.kaydet, panelCiz = P.prototype.panelCiz, durumYaz = P.prototype.durumYaz;

  var sonTz = null;      // panel, tezgâhın "kur" kancasından sonra doğar
  P.prototype.kur = function () { this.tz = sonTz; this.gTaslak = null; this.gKisi = null; this.gSekme = 0; this.gSuz = null; this.goz = null; this.snc = null; kur.apply(this, arguments); if (this.tz) kapaliCiz(this.tz); };
  P.prototype.ac = function (yol) {
    var v = this.v, k = this.gozIstek || null; this.gozIstek = null;
    if (!/^sunucu/.test(yol || '')) {
      if (kapaliMi(v)) { soyle(this, '(Sunucu kapalı: oyuna bağlı değilsin, panel açılmaz)'); if (this.acik) return; ac.call(this, 'sunucu'); return; }
      if (v.guvenlik && !G.girer(v, k || ben(v))) {
        k = k || ben(v); var u = G.kisi(v, k), kara = u && u.kara && G.uygulanir(v);
        G.yaz(v, k, kara ? 'Denied: Dashboard open blocked by blacklist.' : 'Denied: Dashboard open blocked: missing dashboard permission.');
        soyle(this, k + ' = tuşuna bastı, panel açılmadı: ' + (kara ? 'You are blacklisted from the Mappet dashboard.' : 'You don\'t have dashboard access.'));
        if (this.acik) this.kapat();
        this.temiz = this.yazi(); this.tz.is(null, 'goz:' + k + ':hayir', true); return;
      }
    }
    this.goz = k; ac.call(this, k ? yol || 'security' : yol);
    if (k) { this.temiz = this.yazi(); this.s.is(null, 'goz:' + k); }
  };
  P.prototype.kaydet = function (elle) {
    if (this.degismis()) { if (this.v.guvenlik) G.panelKaydi(this.v, JSON.parse(this.temiz)); if (this.v.sunucu) S.esitle(this.v); }
    return kaydet.call(this, elle);
  };
  P.prototype.panelCiz = function () {
    var self = this, v = this.v;
    panelCiz.call(this);
    if (!this.goz) return;
    Array.prototype.forEach.call(this.k.querySelectorAll('.mp-nav [data-p]'), function (d) {
      var b = d.dataset.p.slice(6), z = b in IZIN ? IZIN[b] : b;
      if (z && !G.yetkisi(v, self.goz, z)) d.remove();
    });
    var s = this.k.querySelector('.mp-ust strong'); s.textContent = this.goz + ' bakıyor: ' + s.textContent;
  };
  P.prototype.durumYaz = function () {
    durumYaz.call(this);
    var d = this.k.querySelector('.mp-durum'), k = this.acik && this.acik[0] === 'panel' && this.bolum === 'security' && this.v.guvenlik && !this.goz && taslakDegisti(this);
    if (!d) return;
    if (k) { d.textContent = '[Kaydedilmedi]'; d.classList.add('degisik'); }
    if (this.goz || this.acik && this.acik[0] === 'sunucu') d.textContent = '';
  };

  // ---- Sunucu klasörü ve konsolu ----

  function klasor(yol) { return yol.replace(/\/?[^/]*$/, ''); }
  function son(yol) { return yol.split('/').pop(); }
  /** Bir klasörün içindekiler: [{ ad, yol, klasor, gun }], önce klasörler. */
  function icindekiler(adlar, yol, gun) {
    var bas = yol ? yol + '/' : '', kl = {}, ds = [];
    adlar.forEach(function (y) {
      if (y.indexOf(bas) !== 0 || y === bas) return;
      var p = y.slice(bas.length).split('/');
      if (p.length > 1 || gun(y).klasor) kl[p[0]] = 1; else ds.push({ ad: p[0], yol: y, gun: gun(y).gun || '' });
    });
    return Object.keys(kl).sort().map(function (a) { return { ad: a, yol: bas + a, klasor: true, gun: '' }; }).concat(ds.sort(function (a, b) { return a.ad < b.ad ? -1 : 1; }));
  }

  P.EKRAN_CIZ.sunucu = function (f) {
    var self = this, v = this.v, adlar = Object.keys(v.sunucu || {}), d = this.snc = this.snc || { sunucu: adlar[0], yol: '', dosya: null, zip: null, icyol: '', pano: null, not: '', gecmis: [] }, s = v.sunucu[d.sunucu], tek = adlar.length < 2;
    if (d.zip && !(s.dosya[d.zip] || {}).zip) { d.zip = null; d.dosya = null; }
    if (d.dosya && (d.zip ? s.dosya[d.zip].zip[d.dosya] === undefined : !s.dosya[d.dosya])) d.dosya = null;
    f.className = 'snc'; if (this.k.querySelector) this.k.classList.remove('seffaf', 'grafli');
    function ciz(p) { var kd = self.k.querySelector('.snc-liste'), y = kd ? kd.scrollTop : 0; self.ciz(); kd = self.k.querySelector('.snc-liste'); if (kd) kd.scrollTop = y; if (p) self.odak(p); }
    function is(iz, p) {
      var once = JSON.stringify(v.sunucu[S.ana(v)].acilis || 0);
      d.not = S.yap(v, iz) || ''; self.temiz = self.yazi(); self.gTaslak = null;
      if (JSON.stringify(v.sunucu[S.ana(v)].acilis || 0) !== once) self.sncBekle = Date.now() + 1200;
      self.tz.is(null, iz, true); kapaliCiz(self.tz); ciz(p);
    }

    // Üst satır: sunucular, açık mı, başlat ve durdur
    var u = yap('div', 'snc-ust');
    if (!tek) adlar.forEach(function (a) { var b = dugme('snc-ad', a, 'snc/' + a, function () { d.sunucu = a; d.yol = ''; d.dosya = null; d.zip = null; ciz('snc/' + a); }); b.setAttribute('aria-pressed', a === d.sunucu); u.append(b); });
    if (s.tur !== 'klasor') u.append(yap('span', 'snc-hal' + (s.acik ? ' acik' : ''), s.tur ? (s.acik ? 'bağlı' : 'bağlı değil') : (tek ? 'Sunucu ' : '') + (s.acik ? 'açık' : 'kapalı')));
    if (s.tur === 'istemci') u.append(dugme(s.acik ? '' : 'mp-calistir', s.acik ? 'Sunucudan ayrıl' : 'Sunucuya bağlan', s.acik ? 'snc/durdur' : 'snc/baslat', function () { is('sunucu:' + d.sunucu + (s.acik ? ':durdur' : ':baslat'), s.acik ? 'snc/baslat' : 'snc/durdur'); }));
    else if (!s.tur) u.append(s.acik ? dugme('', 'Sunucuyu durdur', 'snc/durdur', function () { is('sunucu:' + d.sunucu + ':durdur', 'snc/baslat'); }) : dugme('mp-calistir', 'Sunucuyu başlat', 'snc/baslat', function () { is('sunucu:' + d.sunucu + ':baslat', 'snc/durdur'); }));
    f.append(u);

    // Klasör
    var orta = yap('div', 'snc-orta'), sol = yap('div', 'snc-sol'), yol = yap('div', 'snc-yol'), l = yap('div', 'snc-liste'), sag = yap('div', 'snc-sag'), zip = d.zip && s.dosya[d.zip] && s.dosya[d.zip].zip;
    function kok(yazi, p, git) { var b = dugme('', yazi, p, git); yol.append(b); }
    kok(s.tur === 'klasor' ? d.sunucu : s.tur ? 'oyun klasörü' : 'sunucu klasörü', 'yol/', function () { d.yol = ''; d.zip = null; d.dosya = null; ciz(); });
    (d.yol ? d.yol.split('/') : []).forEach(function (p, i, t) { yol.append(yap('span', '', '/')); kok(p, 'yol/' + t.slice(0, i + 1).join('/'), function () { d.yol = t.slice(0, i + 1).join('/'); d.zip = null; d.dosya = null; ciz(); }); });
    if (zip) { yol.append(yap('span', '', '/')); kok(son(d.zip), 'yol/zip', function () { d.icyol = ''; d.dosya = null; ciz(); }); (d.icyol ? d.icyol.split('/') : []).forEach(function (p) { yol.append(yap('span', '', '/' + p)); }); }
    var liste = zip ? icindekiler(Object.keys(zip), d.icyol, function () { return {}; }) : icindekiler(Object.keys(s.dosya), d.yol, function (y) { return s.dosya[y]; });
    if (zip || d.yol) l.append(dugme('geri', 'Üst klasör', 'snc/geri', function () { d.dosya = null; if (zip) { if (d.icyol) d.icyol = klasor(d.icyol); else { d.dosya = d.zip; d.zip = null; } } else d.yol = klasor(d.yol); ciz(); }));
    liste.forEach(function (x) {
      var b = dugme(x.klasor ? 'klasor' : /\.zip$/.test(x.ad) ? 'zip' : 'dosya', '', 'dosya/' + (zip ? 'zip!' : '') + x.yol, function () {
        d.not = ''; d.duzen = false; d.sor = null;
        if (zip) { if (x.klasor) { d.icyol = x.yol; d.dosya = null; } else d.dosya = x.yol; }
        else if (x.klasor) { d.yol = x.yol; d.dosya = null; } else d.dosya = x.yol;
        ciz(x.klasor ? null : 'dosya/' + (zip ? 'zip!' : '') + x.yol);
      });
      b.append(yap('span', '', x.ad), yap('small', '', x.klasor ? 'klasör' : x.gun)); b.setAttribute('aria-pressed', d.dosya === x.yol && !x.klasor); l.append(b);
    });
    if (!liste.length) l.append(yap('p', 'mp-bos', 'Bu klasör boş.'));
    sol.append(yol, l);
    if (d.pano && !zip) {
      var hedef = (d.yol ? d.yol + '/' : '') + son(d.pano.yol), var_ = !!s.dosya[hedef], pb = yap('div', 'snc-pano');
      function yapistir() { var h = hedef; is('sunucu:' + d.pano.sunucu + ':kopyala:' + d.pano.yol + '>' + (d.pano.sunucu === d.sunucu ? '' : d.sunucu + '!') + h); }
      pb.append(yap('span', '', d.sor === hedef ? son(hedef) + ' burada zaten var.' : 'Kopyalanan: ' + son(d.pano.yol)));
      if (d.sor === hedef) pb.append(dugme('mp-tamam', 'Üzerine yaz', 'snc/uzerine', function () { d.sor = null; d.dosya = hedef; yapistir(); d.pano = null; ciz(); }));
      else pb.append(dugme('mp-tamam', 'Buraya yapıştır', 'snc/yapistir', function () { if (var_) { d.sor = hedef; ciz('snc/uzerine'); return; } d.dosya = hedef; yapistir(); d.pano = null; ciz(); }));
      pb.append(dugme('', 'Vazgeç', 'snc/panosil', function () { d.pano = null; d.sor = null; ciz(); })); sol.append(pb);
    }

    // Seçilen dosya
    var ds = zip ? (d.dosya && zip[d.dosya] !== undefined ? { ic: zip[d.dosya] } : null) : s.dosya[d.dosya], eylem = yap('div', 'snc-eylem');
    if (d.not) sag.append(yap('p', 'mp-uyari', d.not));
    if (zip) {
      var ne = d.dosya || d.icyol, paket = /mappet-packs\//.test(d.zip);
      sag.append(yap('h3', '', ne ? son(ne) : son(d.zip)));
      if (paket) sag.append(yap('p', 'mp-bos', 'İçerik paketi. İçe aktarmak için konsolu kullan: mp pack import'));
      else { eylem.append(dugme('mp-tamam', ne ? 'world/mappet içine çıkar' : 'Hepsini world/mappet içine çıkar', 'snc/cikar', function () { is('sunucu:' + d.sunucu + ':cikar:' + d.zip + '!' + ne, 'snc/cikar'); if (!d.not) { d.not = (ne ? son(ne) : 'Yedeğin hepsi') + ' world/mappet içine yazıldı.'; ciz('snc/cikar'); } })); sag.append(eylem); }
      if (ds) sag.append(yap('pre', '', S.metin(ds.ic)));
    } else if (!ds) sag.append(yap('p', 'mp-bos', 'İçini görmek için bir dosya seç.'));
    else {
      sag.append(yap('h3', '', son(d.dosya)));
      if (d.duzen === 'ad') {
        var fr = yap('form', 'mp-sor'), i = girdi('text', son(d.dosya), function () { }), lb = yap('label', '', 'Yeni ad'), tm = dugme('mp-tamam', 'Tamam', 'snc/adtamam'); tm.type = 'submit'; i.dataset.p = 'snc/ad'; lb.append(i);
        fr.append(lb, tm, dugme('', 'Vazgeç', 'snc/advazgec', function () { d.duzen = false; ciz(); }));
        fr.addEventListener('submit', function (o) { o.preventDefault(); var y = i.value.trim(), h = (klasor(d.dosya) ? klasor(d.dosya) + '/' : '') + y, e = d.dosya; if (!y || /[\\/]/.test(y)) return; d.duzen = false; if (h === e) { ciz(); return; } if (s.dosya[h]) { d.not = y + ' adında bir dosya zaten var.'; ciz(); return; } d.dosya = h; is('sunucu:' + d.sunucu + ':adlandir:' + e + '>' + h); });
        sag.append(fr);
      } else if (d.duzen) {
        var ya = yap('textarea', 'mp-satirici'); ya.rows = 9; ya.spellcheck = false; ya.value = S.metin(ds.ic); ya.dataset.p = 'snc/yazi'; ya.setAttribute('aria-label', son(d.dosya));
        eylem.append(dugme('mp-tamam', 'Dosyayı kaydet', 'snc/kaydet', function () { d.duzen = false; is('sunucu:' + d.sunucu + ':yaz:' + d.dosya + '=' + ya.value, 'snc/duzenle'); }), dugme('', 'Vazgeç', 'snc/vazgec', function () { d.duzen = false; ciz('snc/duzenle'); }));
        sag.append(ya, eylem);
      } else {
        if (ds.zip) eylem.append(dugme('mp-tamam', 'Zip\'i aç', 'snc/ac', function () { d.zip = d.dosya; d.icyol = ''; d.dosya = null; ciz(); }));
        else if (ds.ic !== undefined) eylem.append(dugme('', 'Düzenle', 'snc/duzenle', function () { d.duzen = true; ciz('snc/yazi'); }));
        eylem.append(dugme('', 'Kopyala', 'snc/kopyala', function () { d.pano = { sunucu: d.sunucu, yol: d.dosya }; ciz('snc/yapistir'); }), dugme('', 'Yeniden adlandır', 'snc/adlandir', function () { d.duzen = 'ad'; ciz('snc/ad'); }), dugme('', 'Sil', 'snc/sil', function () { var e = d.dosya; d.dosya = null; is('sunucu:' + d.sunucu + ':sil:' + e); }));
        sag.append(eylem);
        if (ds.zip) sag.append(yap('p', '', Object.keys(ds.zip).length + ' dosya var. İçine bakmak için aç.')); else sag.append(ds.ic === undefined ? yap('p', 'mp-bos', 'Bu dosya yazı değil, içi açılıp okunmaz.') : yap('pre', '', S.metin(ds.ic)));
      }
    }
    orta.append(sol, sag); f.append(orta);

    if (s.tur === 'klasor') return 'Sunucu bilgisayarı';

    // Konsol
    var kn = yap('div', 'snc-konsol'), ck = yap('div', 'snc-cikti'), form = yap('form'), g = girdi('text', '', function () { }), yer = d.gecmis.length, yl = dugme('mp-tamam', 'Gönder', 'snc/gonder');
    s.konsol.forEach(function (y) { ck.append(yap('p', /^> /.test(y) ? 'gir' : /ERROR|FATAL|reject|refusing|failed|açılmadı|reddedildi/i.test(y) ? 'hata' : /WARN/.test(y) ? 'uyar' : '', y)); });
    if (!s.konsol.length) ck.append(yap('p', 'mp-bos', 'Konsol boş.'));
    g.dataset.p = 'snc/komut'; g.placeholder = 'Konsol komutu, / yazmadan'; g.setAttribute('aria-label', 'Konsol komutu'); g.setAttribute('autocapitalize', 'off'); yl.type = 'submit';
    form.addEventListener('submit', function (o) {
      o.preventDefault(); var y = g.value.trim().replace(/^\//, ''); if (!y) return;
      d.gecmis.push(y); is('sunucu:' + d.sunucu + ':konsol:' + y, 'snc/komut');
      if (d.sunucu === S.ana(v) && s.acik && /^mp state (set|add|clear) ~/.test(y)) self.tz.is({ tur: 'komut', yazi: '/' + y });
    });
    g.addEventListener('keydown', function (o) { if (o.key === 'ArrowUp' && yer > 0) { o.preventDefault(); g.value = d.gecmis[--yer]; } else if (o.key === 'ArrowDown') { o.preventDefault(); yer = Math.min(d.gecmis.length, yer + 1); g.value = d.gecmis[yer] || ''; } });
    form.append(g, yl); kn.append(yap('strong', '', s.tur ? 'Oyunun günlüğü' : 'Konsol' + (tek ? '' : ' (' + d.sunucu + ')')), ck); if (!s.tur) kn.append(form); f.append(kn);
    // Son satır hep görünsün: başarı çubuğu açılıp konsolu kısalttığında da.
    var dipte = true; function dibe() { if (dipte) ck.scrollTop = ck.scrollHeight; }
    ck.addEventListener('scroll', function () { dipte = ck.scrollTop + ck.clientHeight >= ck.scrollHeight - 24; });
    setTimeout(dibe, 0); if (window.ResizeObserver) new ResizeObserver(dibe).observe(ck);
    return 'Sunucu bilgisayarı';
  };

  /** Sunucu kapalıyken oyunun üstünde duran yazı. */
  function kapaliCiz(tz) {
    var o = tz.kutu.querySelector('.oyun'), e = o.querySelector('.snc-kapali'), k = !!tz.panelli && !!tz.kurulum && kapaliMi(tz.kurulum);
    if (!k) { if (e) e.remove(); return; }
    if (e) return;
    e = yap('div', 'snc-kapali'); e.append(yap('strong', '', 'Sunucu kapalı'), yap('p', '', 'Oyuna dönmek için sunucuyu başlat.'), dugme('mp-tamam', 'Klasörü ve konsolu aç', 'snc/oyundan', function () { tz.mp.ac('sunucu'); })); o.append(e);
  }

  // ---- /mp profile tablosu ----

  /** Son ölçüm; yanında bir önceki ölçümün toplamı durur. */
  function profilCiz(tz, e) {
    var kap = tz.kutu.querySelector('.prf'), once = tz.profil, t, b;
    if (kap) kap.remove();
    tz.profil = e; if (!e) return;
    kap = yap('div', 'prf'); kap.tabIndex = 0; kap.setAttribute('aria-label', 'Profil tablosu'); t = yap('table'); b = yap('tr');
    kap.append(yap('p', '', 'Son ölçüm: ' + e.sure + ' saniye' + (once ? '. Önceki sütunu: bundan önceki ölçümün toplamı, ' + once.sure + ' saniye' : '')), t, yap('p', 'prf-not', 'Sohbetteki satırların tablosu, süreler ms. Gerçek oyunda yalnız sohbet satırları vardır.'));
    ['', 'İş', 'Çağrı', 'Toplam'].concat(once ? ['Önceki'] : [], ['Ortalama', 'En uzun']).forEach(function (x) { b.append(yap('th', '', x)); }); t.append(b);
    e.satir.forEach(function (r, i) {
      var s = yap('tr'), ad = yap('td', 'prf-is'); s.dataset.p = 'profil/satir/' + (i + 1);
      var o = once && once.satir.filter(function (x) { return x[0] === r[0] && x[1] === r[1]; })[0]; ad.append(yap('small', '', r[0]), ' ' + r[1]);
      s.append(yap('td', '', String(i + 1)), ad); [r[2], r[3]].concat(once ? [o ? o[3] : 'yok'] : [], [r[4], r[5]]).forEach(function (x, n) { s.append(yap('td', once && n === 2 ? 'prf-once' : '', String(x))); }); t.append(s);
    });
    tz.kutu.querySelector('.tz-oyun').append(kap);
  }

  (window.BootEk = window.BootEk || []).push({
    kur: function (tz) { sonTz = tz; tz.profil = null; profilCiz(tz); if (!tz.panelli) kapaliCiz(tz); },
    olay: function (tz, e) { if (e.t === 'profil') profilCiz(tz, e); },
    anlik: function (tz, d) {
      var v = tz.panelli && tz.kurulum, s = v && v.sunucu && v.sunucu[S.ana(v)];
      if (!s || !s.acik || tz.mp.sncBekle > Date.now() || JSON.stringify(s.bellek) === JSON.stringify(d.sunucuDefteri)) return;
      var degisik = tz.mp.degismis(); s.bellek = K.kopya(d.sunucuDefteri); if (!degisik) tz.mp.temiz = tz.mp.yazi();
    },
    dugme: function (tz, ad, kutu) {
      var m = /^kalabalik:(\d+)$/.exec(ad), g = /^goz:(.+)$/.exec(ad);
      if (m) kutu.append(dugme('', m[1] + ' oyuncu girsin', 'kalabalik', function () { tz.is({ tur: 'kalabalik', n: Number(m[1]) }, 'kalabalik:' + m[1]); }));
      else if (g) kutu.append(dugme('', g[1] + ' paneli açsın', 'goz/' + g[1], function () { if (tz.mp.acik) tz.mp.kapat(); tz.mp.gozIstek = g[1]; tz.mp.ac('security'); }));
      else if (ad === 'sunucu') kutu.append(dugme('tz-tetik', 'Sunucu bilgisayarı', 'sunucu', function () { if (tz.mp.acik) tz.mp.kapat(); tz.mp.ac('sunucu'); }));
      else return false;
      return true;
    }
  });
})();
