/* Mappet Bootcamp: boss arenası derslerinin düğmeleri. Kurallar arena.js içindedir (Web Worker).

   "kontrol" listesine yazılabilenler (ortam):
     ["dovus", "gardiyan", "Bossa vur"]            uzaktaysan yanına koşarsın, yakındaysan elindekiyle vurursun; ilk öğe bir liste de olabilir
     ["kac", "Çemberden çık"]                      üstünde durduğun kırmızı çemberin dışına koşarsın
     ["kapi", "Ece", 0, "Ece de girsin"]           Ece, kurulumdaki 0. tetikleyici bloğuna sağ tıklar
     ["komut", "/mp script reload arena", "Scripti yenile"]     yetkili oyuncu olarak komut yazarsın
     ["doldur", "Çantanı doldur"] ["bosalt", "Bir göz boşalt"]  çantayı taşla doldurur, son gözü açar
     ["isinla", 18, -6, "Uzağa ışınlan"]           birinin /tp ile çekmesi gibi: yürümeden gidersin
     ["hafta", "Gelecek hafta"]                    saat yedi gün ileri alınır
   "defterGoster": ["arena", "odul_*"]          defter panelinde yalnız bu satırlar görünür (yıldız: böyle başlayanlar) */
(function () {
  'use strict';

  function dugme(tz, ad, k) {
    if (!Array.isArray(ad) || !/^(dovus|kac|kapi|komut|doldur|bosalt|hafta|isinla)$/.test(ad[0])) return;
    var n = ad[0], d = tz.arac.dugme(n === 'komut' ? '' : 'tz-tetik', ad[ad.length - 1], function () {
      if (tz.mp && tz.mp.acik) tz.mp.kapat();
      if (n === 'komut') { tz.is({ tur: 'komut', yazi: ad[1] }, 'komut:' + ad[1]); return; }
      if (n === 'hafta') { tz.isci.postMessage({ t: 'gun', ms: 7 * 86400000, yazi: 'Bir hafta geçti' }); return; }
      if (n === 'dovus' && tz.oyun.sahne.salla) tz.oyun.sahne.salla();
      tz.yolla({ t: 'ek', ad: 'arena', is: n, npc: ad[1], kim: ad[1], n: ad[2], x: ad[1], z: ad[2] });
    });
    d.dataset.p = n === 'komut' ? 'komut' : ad.slice(0, -1).join('/');
    k.appendChild(d);
    return true;
  }

  /** "defterGoster": ["arena", "odul_*"] yalnız bu satırları gösterir; arenanın defteri kalabalık. */
  function sec(tz) {
    var l = tz.adim && (tz.adim.ortam || {}).defterGoster;
    if (!Array.isArray(l)) { tz.defter.style.visibility = ''; return; }
    [].forEach.call(tz.defter.querySelectorAll('dl'), function (d) {
      var var_ = false;
      [].forEach.call(d.querySelectorAll('dt'), function (t) {
        var g = l.some(function (a) { return a.slice(-1) === '*' ? t.textContent.indexOf(a.slice(0, -1)) === 0 : a === t.textContent; });
        t.hidden = t.nextSibling.hidden = !g; var_ = var_ || g;
      });
      d.hidden = d.previousSibling.hidden = !var_;
    });
    tz.defter.style.visibility = tz.defter.querySelector('dl:not([hidden])') ? '' : 'hidden';
    [].forEach.call(tz.defter.querySelectorAll('.bos'), function (b) { b.hidden = b.previousSibling.hidden = true; });
  }

  (window.BootEk = window.BootEk || []).push({ dugme: dugme, anlik: sec });
})();
