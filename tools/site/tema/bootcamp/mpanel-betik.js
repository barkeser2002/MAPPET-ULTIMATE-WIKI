/* Mappet Bootcamp: Scriptler panelinin araçları (Script ayarları, kütüphaneler, REPL, belgeler, bul ve değiştir, satıra git) ve Loglar bölümü.

   Araçlar yalnız isteyen derste görünür: kurulumda "araclar": ["ayar", "kutuphane", "repl", "belge", "bul"].
   Adlar Mappet'in Türkçe dil dosyasındadır; script kuralları betik.js, log süzgeci sunucu.js içindedir. */
(function () {
  'use strict';

  var P = window.BootMPanel, A = P.arac, yap = A.yap, dugme = A.dugme, girdi = A.girdi, secmeli = A.secmeli;

  function ayar(v, ad) { return Object.assign({ benzersiz: true, genel: false, kutuphaneler: [] }, (v.betik || {})[ad]); }
  function ayarla(self, ad, ne, d) { var b = self.v.betik = self.v.betik || {}; b[ad] = ayar(self.v, ad); b[ad][ne] = d; self.degisti(); }
  function anahtar(yazi, acik, p, degis) {
    var l = yap('label', 'mp-anahtar'), i = yap('input'); i.type = 'checkbox'; i.checked = acik; i.dataset.p = p;
    i.addEventListener('change', function () { degis(i.checked); }); l.append(i, yazi); return l;
  }

  // ---- Scriptler: editörün çevresi ----

  /** mpanel.js çağırır: f editörün kabı, k editör, ad açık script, alt liste altındaki düğmeler. */
  P.BETIK = function (f, k, ad, alt) {
    var self = this, istek = this.v.araclar;
    if (!istek) return;
    function var_(x) { return istek.indexOf(x) >= 0; }
    f.classList.add('mp-betikli');
    var u = yap('div', 'mp-araclar'), durum = yap('div', 'mp-satirdurum'), ed = this.ed;
    if (var_('repl')) u.append(dugme('', 'REPL', 'repl', function () { self.replAcik = !self.replAcik; self.ciz(); self.odak(self.replAcik ? 'repl/kod' : 'repl'); }));
    if (var_('belge')) u.append(dugme('', 'Script belgeleri', 'belge', function () { belgeler(self); }));
    if (var_('kutuphane')) u.append(dugme('', 'Kütüphaneleri yönet...', 'kutuphane', function () { kutuphaneler(self, ad); }));
    if (var_('bul')) u.append(dugme('', 'Bul ve değiştir (Ctrl+F)', 'bul', function () { arama(self, f, k, 'bul'); }), dugme('', 'Satıra git (Ctrl+G)', 'satir', function () { arama(self, f, k, 'satir'); }));
    if (u.children.length) f.insertBefore(u, k);
    if (var_('ayar')) {
      var a = yap('div', 'mp-betikayar'); a.append(yap('span', '', 'Script ayarları'),
        anahtar('Benzersiz', ayar(this.v, ad).benzersiz, 'ayar/benzersiz', function (y) { ayarla(self, ad, 'benzersiz', y); }),
        anahtar('Genel kütüphane', ayar(this.v, ad).genel, 'ayar/genel', function (y) { ayarla(self, ad, 'genel', y); }));
      alt.append(a);
    }
    f.append(durum);
    function yer() {
      var y = ed.y, once = y.value.slice(0, y.selectionStart).split('\n');
      durum.textContent = 'Satır ' + once.length + ', Sütun ' + (once[once.length - 1].length + 1) + (self.hatalar[ad] && self.hatalar[ad].satir ? '   ' + self.hatalar[ad].satir + '. satırda hata' : '');
    }
    ['keyup', 'click', 'input', 'focus'].forEach(function (t) { ed.y.addEventListener(t, yer); });
    if (var_('bul')) k.addEventListener('keydown', function (o) {
      var t = o.key.toLowerCase();
      if ((o.ctrlKey || o.metaKey) && (t === 'f' || t === 'g')) { o.preventDefault(); arama(self, f, k, t === 'f' ? 'bul' : 'satir'); }
    });
    yer();
    if (this.replAcik && var_('repl')) repl(self, f, k, durum);
  };

  // ---- Bul ve değiştir, satıra git ----

  function arama(self, f, k, tur) {
    var eski = f.querySelector('.mp-arama'), a = yap('form', 'mp-arama'), ed = self.ed, y = ed.y;
    if (eski) { var ayni = eski.dataset.tur === tur; eski.remove(); if (ayni) { y.focus(); return; } }
    a.dataset.tur = tur;
    var durum = yap('span', 'mp-aramadurum'); durum.setAttribute('role', 'status');
    function kapat() { a.remove(); y.focus(); }
    a.addEventListener('keydown', function (o) { if (o.key === 'Escape') { o.preventDefault(); o.stopPropagation(); kapat(); } });
    function goster(bas, uz) {
      var s = y.value.slice(0, bas).split('\n').length;
      ed.yer(s); y.setSelectionRange(bas, bas + uz); ed.hata(0); ed.isaretle([s]);
      ed.kaydir.scrollTop = Math.max(0, (s - 4) * parseFloat(getComputedStyle(ed.boya).lineHeight));
    }
    if (tur === 'satir') {
      var n = girdi('number', '', function () { }); n.dataset.p = 'satir/no'; n.min = 1; n.setAttribute('aria-label', 'Satır'); n.placeholder = 'Satır';
      durum.textContent = '1 - ' + y.value.split('\n').length;
      var g = dugme('mp-tamam', 'Git', 'satir/git'); g.type = 'submit';
      a.append(n, g, durum, dugme('', 'Kapat (Esc)', 'satir/kapat', kapat));
      a.addEventListener('submit', function (o) {
        o.preventDefault(); var l = y.value.split('\n'), s = Number(n.value);
        if (!(s >= 1 && s <= l.length)) { durum.textContent = 'Geçersiz satır numarası'; return; }
        goster(l.slice(0, s - 1).join('\n').length + (s > 1 ? 1 : 0), 0); durum.textContent = s + '. satır'; self.s.is(null, 'satir:' + s);
      });
      f.insertBefore(a, k); n.focus(); return;
    }
    var bul = girdi('text', '', function () { sayac(); }), yeni = girdi('text', '', function () { }), harf, son = -1;
    bul.placeholder = 'Bul'; yeni.placeholder = 'Şununla değiştir'; bul.dataset.p = 'bul/ne'; yeni.dataset.p = 'bul/yeni'; bul.setAttribute('aria-label', 'Bul'); yeni.setAttribute('aria-label', 'Şununla değiştir');
    harf = anahtar('Büyük/küçük harfe duyarlı', true, 'bul/harf', function () { sayac(); });
    function duyarli() { return harf.querySelector('input').checked; }
    function yerler() {
      var l = [], m = y.value, ne = bul.value, i;
      if (!ne) return l;
      if (!duyarli()) { m = m.toLowerCase(); ne = ne.toLowerCase(); }
      for (i = m.indexOf(ne); i >= 0; i = m.indexOf(ne, i + ne.length)) l.push(i);
      return l;
    }
    function sayac() { var l = yerler(); son = -1; durum.textContent = !bul.value ? '' : l.length ? l.length + ' eşleşme' : 'Eşleşme yok'; }
    function sonraki() { var l = yerler(); if (!l.length) { sayac(); return; } son = (son + 1) % l.length; durum.textContent = (son + 1) + ' / ' + l.length; goster(l[son], bul.value.length); }
    function koy(l) {
      var m = y.value, ne = bul.value.length, i;
      for (i = l.length - 1; i >= 0; i--) m = m.slice(0, l[i]) + yeni.value + m.slice(l[i] + ne);
      y.value = m; y.dispatchEvent(new Event('input')); ed.oneriKapat();
    }
    var ara = dugme('mp-tamam', 'Bul', 'bul/sonraki'); ara.type = 'submit';
    a.append(bul, ara, yeni, dugme('', 'Değiştir', 'bul/bir', function () { var l = yerler(); if (!l.length) { sayac(); return; } if (son < 0) { sonraki(); return; } koy([l[son]]); son--; sonraki(); durum.textContent = '1 yer değiştirildi'; }),
      dugme('', 'Tümü', 'bul/tumu', function () { var l = yerler(); if (!l.length) { sayac(); return; } koy(l); durum.textContent = l.length + ' yer değiştirildi'; }), harf, durum, dugme('', 'Kapat (Esc)', 'bul/kapat', kapat));
    a.addEventListener('submit', function (o) { o.preventDefault(); sonraki(); });
    f.insertBefore(a, k); bul.focus();
  }

  // ---- Script kütüphaneleri ----

  function pencere(self, baslik, donus) {
    var e = yap('div', 'mp-kaplama'), u = yap('header', 'mp-ust'), ic = yap('div', 'mp-ic mp-tek'), f = yap('div', 'mp-form');
    function kapat() { e.remove(); Array.prototype.forEach.call(self.k.children, function (x) { x.inert = false; }); self.odak(donus); }
    u.append(yap('strong', '', baslik), dugme('mp-x', 'Kapat', 'pencere/kapat', kapat));
    e.addEventListener('keydown', function (o) { if (o.key === 'Escape') { o.preventDefault(); o.stopPropagation(); kapat(); } });
    ic.append(f); e.append(u, ic); Array.prototype.forEach.call(self.k.children, function (x) { x.inert = true; }); self.k.append(e);
    u.lastChild.focus();
    return f;
  }
  function kutuphaneler(self, ad) {
    var f = pencere(self, 'Script kütüphaneleri: ' + ad, 'kutuphane');
    function ciz() {
      var l = ayar(self.v, ad).kutuphaneler, hepsi = Object.keys(self.v.scripts).filter(function (x) { return x !== ad && l.indexOf(x) < 0; }), kap = yap('div', 'mp-esyalar');
      l.forEach(function (x, i) {
        var s = yap('div', 'mp-esyasatir'); s.append(yap('code', '', x), dugme('', 'Bu kütüphaneyi kaldır', 'kutuphane/' + x + '/sil', function () { ayarla(self, ad, 'kutuphaneler', l.filter(function (_, j) { return j !== i; })); ciz(); })); kap.append(s);
      });
      if (!l.length) kap.append(yap('p', 'mp-bos', 'Bu scriptin kütüphanesi yok.'));
      var sec = secmeli([['', 'Kütüphane ekle...']].concat(hepsi.map(function (x) { return [x, x]; })), '', function (y) { if (!y) return; ayarla(self, ad, 'kutuphaneler', l.concat(y)); ciz(); });
      sec.dataset.p = 'kutuphane+'; sec.setAttribute('aria-label', 'Kütüphane ekle...');
      f.replaceChildren(yap('p', '', 'Bu listedeki scriptlerin kodu, sırayla, bu scriptin önüne eklenir. Hepsi aynı kutuları paylaşır.'), kap, sec);
    }
    ciz();
  }

  // ---- REPL ----

  function repl(self, f, k, durum) {
    var l = self.replKutu = self.replKutu || [], g = self.replGecmis = self.replGecmis || [], yer = g.length, w = yap('div', 'mp-repl'), cik = yap('div', 'mp-replcikti'), form = yap('form', 'mp-replform'), i = yap('textarea');
    k.hidden = true; durum.hidden = true; f.querySelectorAll('.mp-arama').forEach(function (e) { e.remove(); });
    i.rows = 2; i.spellcheck = false; i.dataset.p = 'repl/kod'; i.setAttribute('aria-label', 'REPL satırı'); i.placeholder = 'c, s ve mappet hazır. Enter çalıştırır, Shift+Enter alt satıra iner.'; i.autocomplete = 'off'; i.setAttribute('autocapitalize', 'off');
    var c = dugme('mp-calistir', 'Çalıştır', 'repl/calistir'); c.type = 'submit'; form.append(i, c);
    function ciz() {
      cik.replaceChildren(yap('p', 'mp-bos', 'REPL (etkileşimli konsol). Kod sunucuda çalışır: burada değiştirdiğin state oyunda da değişir. Ekranı boşaltmak için clear() yaz.'));
      l.forEach(function (x) { cik.append(yap('pre', 'gir', x.kod)); if (x.cikti !== undefined) { var p = yap('pre', x.hata ? 'hata' : /^§7/.test(x.cikti) ? 'bos' : '', x.cikti.replace(/§./g, '')); cik.append(p); } });
      cik.scrollTop = cik.scrollHeight;
    }
    self.replCiz = ciz;
    function gonder() {
      var kod = i.value.trim(); if (!kod) return;
      g.push(kod); yer = g.length; i.value = '';
      if (/^clear\(\);?$/.test(kod)) { l.length = 0; ciz(); return; }
      l.push({ kod: kod }); ciz(); self.s.is({ tur: 'repl', kod: kod }, 'repl:' + kod);
    }
    i.addEventListener('keydown', function (o) {
      if (o.key === 'Enter' && !o.shiftKey) { o.preventDefault(); gonder(); }
      else if ((o.ctrlKey || o.metaKey) && o.key === 'ArrowUp' && yer > 0) { o.preventDefault(); i.value = g[--yer]; }
      else if ((o.ctrlKey || o.metaKey) && o.key === 'ArrowDown') { o.preventDefault(); yer = Math.min(g.length, yer + 1); i.value = g[yer] || ''; }
    });
    form.addEventListener('submit', function (o) { o.preventDefault(); gonder(); i.focus(); });
    w.append(cik, form); f.append(w); ciz();
  }

  // ---- Script belgeleri: kopyada yalnız derslerde geçen emirler var ----

  var BELGE = {
    IScriptEvent: [['getSubject()', 'Olayı başlatan varlık. Yoksa null.'], ['getServer()', 'Sunucu nesnesi.'], ['getWorld()', 'Olayın geçtiği dünya.'], ['getStorage()', 'Bu scriptin deposu. Yalnız kayıtlı scriptte vardır.'], ['getValue(String key)', 'Olayın getirdiği bilgi.'], ['cancel()', 'Olayı iptal eder.'], ['scheduleScript(int delay, function f)', 'Fonksiyonu verilen tick kadar sonra çalıştırır.']],
    IScriptPlayer: [['send(String message)', 'Oyuncunun sohbetine yazar.'], ['sendActionBar(String title)', 'Envanter çubuğunun üstünde üç saniye duran yazı.'], ['sendTitle(String title)', 'Ekranın ortasına büyük yazı.'], ['sendSubtitle(String title)', 'Başlığın altındaki satır. Başlık da gönderilmelidir.'], ['getStates()', 'Oyuncunun state defteri.'], ['giveItem(IScriptItemStack stack)', 'Eşya verir.'], ['getName()', 'Oyuncunun adı.'], ['getXpLevel()', 'Deneyim seviyesi.'], ['playStaticSound(String event, double volume, double pitch)', 'Yalnız bu oyuncuya ses çalar.']],
    IMappetStates: [['getNumber(String id)', 'Sayı okur. Yoksa 0.'], ['setNumber(String id, double value)', 'Sayı yazar.'], ['add(String id, double value)', 'Sayıya ekler.'], ['getString(String id)', 'Yazı okur. Yoksa boş yazı.'], ['has(String id)', 'Böyle bir satır var mı?'], ['reset(String id)', 'Satırı siler.'], ['setExpiry(String id, double seconds)', 'Satır bu kadar saniye sonra kendiliğinden silinir.'], ['getExpiry(String id)', 'Kalan saniye. Süre yoksa 0.']],
    IScriptServer: [['getAllPlayers()', 'Çevrimiçi oyuncuların listesi.'], ['getPlayer(String username)', 'Adıyla oyuncu. Yoksa null.'], ['getStates()', 'Sunucunun state defteri.']],
    IScriptFactory: [['createItem(String itemId, int count)', 'Eşya yığını yapar.'], ['getLogger()', 'Mappet günlüğü: info, warning, error, debug.'], ['dump(Object object)', 'Nesnenin içindekileri yazı olarak verir. REPL için.'], ['random(double min, double max)', 'İki sayı arasında rastgele sayı.']],
    IScriptStorage: [['get(String key)', 'Değeri verir. Yoksa null.'], ['getNumber(String key)', 'Sayı okur. Yoksa 0.'], ['getString(String key)', 'Yazı okur. Yoksa boş yazı.'], ['set(String key, Object value)', 'Yazı, sayı ya da true/false koyar.'], ['has(String key)', 'Böyle bir değer var mı?'], ['getKeys()', 'Bütün adlar, alfabe sırasıyla.'], ['remove(String key)', 'Değeri siler.']]
  };
  function belgeler(self) {
    var f = pencere(self, 'Script belgeleri', 'belge'), ara = girdi('text', '', function () { ciz(); }), kap = yap('div', 'mp-belge');
    ara.placeholder = 'Ara...'; ara.dataset.p = 'belge/ara'; ara.setAttribute('aria-label', 'Ara...');
    f.append(yap('p', 'mp-bos', 'Gerçek pencerede bütün sınıflar vardır ve açıklamalar İngilizcedir.'), ara, kap);
    function ciz() {
      var ne = ara.value.trim().toLowerCase(), n = 0; kap.replaceChildren();
      Object.keys(BELGE).forEach(function (s) {
        var l = BELGE[s].filter(function (m) { return !ne || (s + '.' + m[0] + ' ' + m[1]).toLowerCase().indexOf(ne) >= 0; });
        if (!l.length) return;
        kap.append(yap('h3', '', s));
        l.forEach(function (m) { n++; var d = yap('p'); d.append(yap('code', '', m[0]), ' ' + m[1]); kap.append(d); });
      });
      if (!n) kap.append(yap('p', 'mp-bos', 'Eşleşen yok.'));
    }
    ciz(); ara.focus();
  }

  // ---- Loglar ----

  var DUZEY = ['ERROR', 'WARNING', 'INFO', 'DEBUG'], AD = { error: 'ERROR', warning: 'WARNING', info: 'INFO', debug: 'DEBUG' };
  function saat(t) { function i(n) { return (n < 10 ? '0' : '') + n; } return t.getFullYear() + '_' + i(t.getMonth() + 1) + '_' + i(t.getDate()) + ' ' + i(t.getHours()) + ':' + i(t.getMinutes()) + ':' + i(t.getSeconds()); }
  P.BOLUM_CIZ.logs = function (ic) {
    var self = this, hepsi = (this.v.log || []).concat(this.canliLog || []), s = this.logSuz = this.logSuz || { duzey: DUZEY.slice(), ara: '', harf: true, regex: false, mesaj: false }, sag = yap('div', 'mp-form mp-loglar'), l = yap('div', 'mp-logliste'), say = yap('p', 'mp-bos'), sol = yap('div', 'mp-liste mp-logsuz');
    function iz() { clearTimeout(self.logSaat); self.logSaat = setTimeout(function () { self.s.is(null, 'logsuz:' + JSON.stringify(s)); }, 450); }
    function ciz() {
      var g = window.Sunucu.logSuz(hepsi, s);
      say.textContent = g.length + ' / ' + hepsi.length + ' satır';
      l.replaceChildren.apply(l, g.map(function (x, i) { var p = yap('p', x.duzey); p.dataset.p = 'log/satir/' + i; p.append(yap('span', '', '[' + x.saat + ']'), yap('b', '', x.duzey), yap('span', 'yazi', x.yazi)); return p; }));
      l.scrollTop = l.scrollHeight;
    }
    sol.append(yap('span', '', 'Seviyeler'));
    DUZEY.forEach(function (d) { sol.append(anahtar(d, s.duzey.indexOf(d) >= 0, 'log/' + d, function (y) { s.duzey = DUZEY.filter(function (x) { return x === d ? y : s.duzey.indexOf(x) >= 0; }); ciz(); iz(); })); });
    [['harf', 'Büyük/küçük harfi yoksay'], ['regex', 'Regex'], ['mesaj', 'Yalnızca mesaj']].forEach(function (x) { sol.append(anahtar(x[1], s[x[0]], 'log/' + x[0], function (y) { s[x[0]] = y; ciz(); iz(); })); });
    var ara = girdi('text', s.ara, function (y) { s.ara = y; ciz(); iz(); }); ara.placeholder = 'Ara...'; ara.setAttribute('aria-label', 'Ara...'); ara.dataset.p = 'log/ara';
    var u = yap('div', 'mp-logust'); u.append(ara, dugme('', 'Güncelle', 'log/guncelle', function () { self.ciz(); }), say);
    sag.append(u, l); ic.append(sol, sag); ciz();
  };

  // ---- Oyundan gelenler ----

  (window.BootEk = window.BootEk || []).push({
    kur: function (tz, adim) { var s = !adim.kurulum && tz.kutu.querySelector('.tz-sekme span'); if (s) s.textContent = ((adim.ortam || {}).scriptAd || 'ilk') + '.js'; if (tz.mp) { tz.mp.canliLog = []; tz.mp.logSuz = null; tz.mp.replKutu = []; tz.mp.replAcik = false; } },
    olay: function (tz, e) {
      var m = tz.mp, l; if (!m || !tz.panelli) return;
      if (e.t === 'repl') { l = m.replKutu || []; for (var i = 0; i < l.length; i++) if (l[i].cikti === undefined) { l[i].cikti = e.cikti; l[i].hata = e.hata; break; } if (m.replAcik && m.replCiz) m.replCiz(); }
      function yaz(d, y) { (m.canliLog = m.canliLog || []).push({ saat: saat(new Date()), duzey: d, yazi: y }); if (m.canliLog.length > 300) m.canliLog.shift(); }
      if (e.t === 'kayit') yaz(AD[e.duzey], e.yazi);
      if (e.t === 'scripthatasi') yaz('ERROR', "[Mappet Script] '" + (e.ana || e.ad) + "' failed in " + (e.fonksiyon || 'main') + '()' + (e.hata.satir ? ' at line ' + e.hata.satir + (e.ana ? ' of ' + e.ad : '') : '') + ': ' + e.hata.mesaj);
    }
  });
})();
