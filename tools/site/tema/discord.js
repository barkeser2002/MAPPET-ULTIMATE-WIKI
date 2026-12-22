/* Bootcamp sayfalarında isteğe bağlı Discord girişi: ilerlemeyi hesaba kaydeder, biten seviyenin rolünü ister,
   giriş yapmayana ilerlemenin yalnız bu tarayıcıda durduğunu hatırlatır. Sunucu tarafı: tools/discord-worker/.
   Giriş sunucusu kapalıysa kurs eskisi gibi tarayıcıdaki kayıtla çalışır. */
(function () {
  'use strict';

  var ayar = document.currentScript.dataset, SUNUCU = ayar.giris, DAVET = ayar.davet;
  var ILERLEME = 'mappet-bootcamp', HESAP = 'mappet-discord';

  function sec(s, e) { return (e || document).querySelector(s); }
  function hepsi(s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); }
  function yap(etiket, sinif, yazi) {
    var e = document.createElement(etiket);
    if (sinif) e.className = sinif;
    if (yazi !== undefined) e.textContent = yazi;
    return e;
  }
  function dugme(sinif, yazi, tikla) { var d = yap('button', sinif, yazi); d.type = 'button'; d.addEventListener('click', tikla); return d; }
  function depoOku(ad) { try { return JSON.parse(localStorage.getItem(ad)) || {}; } catch (e) { return {}; } }
  function depoYaz(ad, veri) { try { localStorage.setItem(ad, JSON.stringify(veri)); } catch (e) { /* yer yok ya da gizli sekme */ } }

  // ---- Hesap: { ad, roller: [verilen seviyeler], silinecek } bu tarayıcıda durur, oturumun kendisi çerezdedir ----

  var hesap = depoOku(HESAP);
  function hesapYaz(degisen) {
    for (var a in degisen) hesap[a] = degisen[a];
    depoYaz(HESAP, hesap);
    ciz();
  }
  function hesapUnut() {
    hesap = {};
    try { localStorage.removeItem(HESAP); } catch (e) { /* gizli sekme */ }
    ciz();
  }

  /** Yanıtın JSON'unu verir. Sunucuya ulaşılamazsa { durum: 'yok' }; sayfa hiçbir zaman bunun yüzünden durmaz. */
  function iste(yol, veri, ek) {
    var secenek = { method: 'POST', credentials: 'include', signal: AbortSignal.timeout(10000) };
    if (veri) secenek.body = JSON.stringify(veri);
    for (var a in ek) secenek[a] = ek[a];
    return fetch(SUNUCU + yol, secenek).then(function (y) { return y.json(); }).then(function (v) {
      if (v.durum === 'giris-yok') hesapUnut();
      return v;
    }).catch(function () { return { durum: 'yok' }; });
  }

  function girisYap() {
    var p = sec('.dc-pencere'), d = p && sec('.ana', p);
    if (d) { d.disabled = true; d.textContent = 'Açılıyor…'; }
    // Sunucu kapalıysa ziyaretçiyi boş bir hata sayfasına gönderme.
    fetch(SUNUCU + '/ben', { credentials: 'include', signal: AbortSignal.timeout(6000) }).then(function (y) {
      if (!y.ok) throw new Error(y.status);
      location.href = SUNUCU + '/giris?donus=' + encodeURIComponent(location.pathname + location.search + location.hash);
    }).catch(function () {
      if (p) p.close(); // açık pencere bildirimin üstünü örter
      bildir('Şu an Discord girişi açılmıyor, biraz sonra yine dene. İlerlemen bu tarayıcıda duruyor.');
    });
  }

  // ---- İlerleme: tarayıcıdaki ile hesaptaki birleşir, hiçbir adım silinmez ----

  function adimlar() {
    var kayit = depoOku(ILERLEME).adim || {}, l = {};
    for (var ders in kayit) l[ders] = Object.keys(kayit[ders]).map(Number);
    return l;
  }
  function adimSayisi() { var l = adimlar(), n = 0; for (var d in l) n += l[d].length; return n; }

  function tarayiciyaEkle(gelen) {
    var kayit = depoOku(ILERLEME), yeni = false;
    kayit.adim = kayit.adim || {};
    for (var ders in gelen) gelen[ders].forEach(function (no) {
      var k = kayit.adim[ders] = kayit.adim[ders] || {};
      if (!k[no]) { k[no] = 1; yeni = true; }
    });
    if (!yeni) return;
    depoYaz(ILERLEME, kayit);
    document.dispatchEvent(new CustomEvent('bootcamp:kayit-degisti'));
  }

  function esitle(ek) {
    return iste('/ilerleme', { adim: adimlar() }, ek).then(function (v) {
      if (!v.adim) return false;
      tarayiciyaEkle(v.adim);
      if (hesap.ad !== v.ad) hesapYaz({ ad: v.ad });
      return true;
    });
  }

  var bekleyen = 0;
  function birazdanEsitle() {
    clearTimeout(bekleyen);
    bekleyen = setTimeout(function () { bekleyen = 0; esitle().then(rolleriIste); }, 3000);
  }
  // Sayfa kapanırken bekleyen kayıt kalmasın.
  addEventListener('pagehide', function () { if (bekleyen) { clearTimeout(bekleyen); bekleyen = 0; esitle({ keepalive: true }); } });

  // ---- Seviye rolleri ----

  var bitenSeviye = {};
  function rolleriIste() {
    if (!hesap.ad) return;
    // Harita sayfasında bütün dersleri bitmiş seviyeler; ders sayfası bunu olayla haber verir.
    var kayit = adimlar();
    hepsi('.seviye[id]').forEach(function (s) {
      var l = hepsi('li[data-ders]', s);
      if (l.length && !sec('.yakinda', s) && l.every(function (li) { return (kayit[li.dataset.ders] || []).length >= Number(li.dataset.adim); })) bitenSeviye[s.id] = 1;
    });
    Object.keys(bitenSeviye).filter(function (s) { return (hesap.roller || []).indexOf(s) < 0; }).reduce(function (once, seviye) {
      return once.then(function () { return iste('/rol?seviye=' + seviye); }).then(function (v) {
        if (v.durum === 'verildi') {
          hesapYaz({ roller: (hesap.roller || []).concat(seviye) });
          bildir("Discord'da artık " + v.rol + ' rolündesin!');
        } else if (v.durum === 'uye-degil') bildir('Seviye rolünü almak için Discord sunucusuna katıl.', DAVET);
      });
    }, Promise.resolve());
  }

  // ---- Bildirim ve pencereler ----

  var kutu, kutuSaat;
  function bildir(yazi, adres) {
    if (!kutu) { kutu = yap('p', 'dc-bildirim'); kutu.setAttribute('role', 'status'); document.body.appendChild(kutu); }
    kutu.textContent = yazi;
    if (adres) { var a = yap('a', '', 'Sunucuya katıl'); a.href = adres; a.rel = 'noopener'; kutu.append(' ', a); }
    kutu.classList.add('ac');
    clearTimeout(kutuSaat);
    kutuSaat = setTimeout(function () { kutu.classList.remove('ac'); }, 8000);
  }

  function pencere(baslik, metinler, dugmeler) {
    var p = yap('dialog', 'kilit-kutusu dc-pencere'), h = yap('h2', '', baslik), alt = yap('div');
    h.id = 'dc-baslik';
    p.setAttribute('aria-labelledby', h.id);
    p.appendChild(h);
    metinler.forEach(function (m, i) { p.appendChild(yap('p', i ? 'dc-ince' : '', m)); });
    dugmeler.forEach(function (d) { alt.appendChild(d); });
    p.appendChild(alt);
    p.addEventListener('click', function (o) { if (o.target === p) p.close(); });
    p.addEventListener('close', function () { p.remove(); });
    document.body.appendChild(p);
    p.showModal();
    return p;
  }
  function kapatici(sinif, yazi) { return dugme(sinif, yazi, function () { this.closest('dialog').close(); }); }

  function hatirlat() {
    var n = adimSayisi();
    pencere(n ? 'İlerlemen kaybolabilir' : 'İlerlemen kaydolsun mu?', [
      (n ? 'Bitirdiğin ' + n + ' adım yalnız bu tarayıcıda duruyor.' : 'Giriş yapmazsan ilerlemen yalnız bu tarayıcıda durur.') +
        ' Tarayıcı verisi silinirse ya da başka cihaza geçersen kaybolur. Discord ile giriş yaparsan hesabına kaydedilir.',
      'Giriş yapınca Mappet BootCamp Discord sunucusuna da katılırsın ve bitirdiğin seviyenin rolünü alırsın. Yalnız Discord adını ve numaranı okuruz; e-postanı ve mesajlarını göremeyiz.'
    ], [dugme('tas ana', 'Discord ile giriş yap', girisYap), kapatici('tas', 'Şimdi değil')]);
  }

  function hesapPenceresi() {
    pencere(hesap.ad, ['İlerlemen Discord hesabına kaydediliyor. Başka cihazda giriş yapınca kaldığın yerden sürer. Yazdığın kodlar yalnız bu tarayıcıda durur.'], [
      kapatici('tas ana', 'Tamam'),
      dugme('tas', 'Çıkış yap', function () { this.closest('dialog').close(); iste('/cikis').then(cikti('Çıkış yaptın. İlerlemen bu tarayıcıda durmaya devam ediyor.')); }),
      dugme('tas', 'Hesaptaki kaydı sil ve çık', function () {
        if (!this.dataset.emin) { this.dataset.emin = 1; this.textContent = 'Emin misin? Yeniden bas'; return; }
        this.closest('dialog').close();
        iste('/ilerleme/sil').then(function (v) {
          if (v.durum !== 'silindi') return bildir('Silinemedi, biraz sonra yine dene.');
          return iste('/cikis').then(cikti('Hesabındaki ilerleme silindi. Bu tarayıcıdaki ilerlemen duruyor.'));
        });
      })
    ]);
  }
  function cikti(yazi) {
    return function (v) {
      if (v.durum === 'yok') return bildir('Sunucuya ulaşılamadı, biraz sonra yine dene.');
      hesapUnut();
      bildir(yazi);
    };
  }

  /** Canlı ders sürerken, oyun oynanırken, menü ya da pencere açıkken, ses çalarken araya girme. */
  function mesgul() {
    return document.hidden || sec('html.canli-ders, dialog[open], .oyun.oynuyor, .tezgah.ui-acik, .ad-pencere:not([hidden]), .ayar-pencere:not([hidden])') ||
      hepsi('audio, video').some(function (e) { return !e.paused; }) ||
      (document.activeElement && document.activeElement.matches('textarea, input, [contenteditable]'));
  }
  var sirada = 0;
  function uygunOluncaHatirlat(ad, bekle) {
    if (hesap.ad) return;
    try { if (sessionStorage.getItem('dc-' + ad)) return; } catch (e) { /* gizli sekme */ }
    clearInterval(sirada);
    var son = Date.now() + 5 * 60 * 1000;
    setTimeout(function () {
      sirada = setInterval(function () {
        if (hesap.ad || Date.now() > son) return clearInterval(sirada);
        if (mesgul()) return;
        clearInterval(sirada);
        try { sessionStorage.setItem('dc-' + ad, 1); } catch (e) { /* gizli sekme */ }
        hatirlat();
      }, 700);
    }, bekle);
  }

  // ---- Üst çubuktaki düğme ----

  var ust = dugme('ust-bag dc-hesap', '', function () { if (hesap.ad) hesapPenceresi(); else hatirlat(); });
  sec('.tema-degis').before(ust);
  function ciz() {
    ust.textContent = hesap.ad || 'Giriş yap';
    ust.setAttribute('aria-label', hesap.ad ? 'Discord hesabın: ' + hesap.ad : 'Discord ile giriş yap');
    ust.classList.toggle('girisli', !!hesap.ad);
  }
  ciz();

  // ---- Kursun haberleri ----

  document.addEventListener('bootcamp:ilerledi', function (o) {
    if (o.detail.seviyeBitti) bitenSeviye[o.detail.seviyeBitti] = 1;
    if (hesap.ad) birazdanEsitle();
    else if (o.detail.dersBitti) uygunOluncaHatirlat(o.detail.ders, 3500);
  });
  // Hemen ardından sayfa yenilenir; silme isteği yenilenen sayfadan, eşitlemeden önce gider.
  document.addEventListener('bootcamp:sifirlandi', function () { if (hesap.ad) hesapYaz({ silinecek: 1 }); });

  // ---- Açılış ----

  var adres = new URL(location.href), sonuc = adres.searchParams.get('discord');
  if (sonuc) {
    adres.searchParams.delete('discord');
    history.replaceState(history.state, '', adres);
  }
  if (sonuc === 'iptal') bildir('Giriş yapılmadı. İlerlemen bu tarayıcıda durmaya devam ediyor.');
  else if (sonuc && sonuc !== 'tamam') bildir('Discord girişi tamamlanamadı, biraz sonra yine dene. İlerlemen bu tarayıcıda duruyor.');

  if (hesap.ad || sonuc === 'tamam') {
    (hesap.silinecek ? iste('/ilerleme/sil').then(function (v) { if (v.durum === 'silindi') hesapYaz({ silinecek: 0 }); return v.durum === 'silindi'; }) : Promise.resolve(true))
      .then(function (temiz) { return temiz && esitle(); })
      .then(function (oldu) {
        if (sonuc === 'tamam') bildir(oldu ? 'Hoş geldin ' + hesap.ad + '! İlerlemen artık hesabına kaydediliyor.' : 'Giriş yapıldı ama ilerleme kaydına ulaşılamadı, biraz sonra yine denenecek.');
        if (oldu) rolleriIste();
      });
  } else if (!sonuc && sec('.boot-giris')) uygunOluncaHatirlat('giris', 1500);

  /** Sertifika için: giriş yapan kişinin { ad } bilgisi ya da null. */
  window.WikiDiscord = { ben: function () { return Promise.resolve(hesap.ad ? { ad: hesap.ad } : null); }, girisYap: girisYap };
})();
