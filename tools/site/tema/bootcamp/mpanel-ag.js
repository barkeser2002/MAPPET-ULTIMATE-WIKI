/* Mappet Bootcamp: McLib'in ayar ekranı (yalnız Mappet, Scriptler, HTTP satırları) ve web sunucusu düğmesi.
   McLib paneli oyunda 0 tuşuyla açılır; McLib'in Türkçe dil dosyası olmadığı için pencerenin adı İngilizcedir.
   kontrol: "mclib" (paneli açan düğme), "web" (taklit web sunucusunu kapatır, açar). Kurallar ag.js'tedir. */
(function () {
  'use strict';

  var P = window.BootMPanel;
  var ALAN = [
    ['http_allowed_hosts', 'Script\'lerin çağırabileceği adresler', 'yazi', 'Alan adları, virgülle ayrılmış. Örnek: api.example.com, *.example.net (yıldız alt adlara izin verir, adın kendisine değil). Boşsa istek atılamaz.'],
    ['http_max_kb', 'En büyük HTTP cevabı (KB)', 'sayi', 'Cevap ya da gönderilen gövde bundan büyükse istek başarısız olur.'],
    ['http_timeout_seconds', 'HTTP süre sınırı (saniye)', 'sayi', 'Cevabın tamamı bu sürede gelmezse istek başarısız olur.']
  ];

  if (P) P.EKRAN_CIZ.mclib = function (f) {
    var yap = P.arac.yap, self = this, v = this.v.ayar = this.v.ayar || {}, k = yap('section', 'mp-kart ag-ayar'), s = yap('p', 'ag-mod');
    ['McLib', 'Metamorph', 'Mappet'].forEach(function (m) { var e = yap('span', '', m); if (m === 'Mappet') e.setAttribute('aria-current', 'true'); s.append(e); });
    k.append(yap('h3', '', 'Scriptler'));
    ALAN.forEach(function (a) { self.formCiz(k, [a.slice(0, 3)], v); k.lastChild.append(yap('small', '', a[3])); });
    f.append(s, k);
    return 'Configuration';
  };

  (window.BootEk = window.BootEk || []).push({
    dugme: function (tz, ad, kutu) {
      var e;
      if (ad === 'mclib') { e = tz.arac.dugme('', 'McLib paneli ( 0 )', function () { if (tz.mp.acik) tz.mp.kapat(); tz.mp.ac('mclib'); }); e.dataset.p = 'mclibAc'; kutu.appendChild(e); return true; }
      if (ad === 'web') { e = tz.arac.dugme('', 'Web sunucusunu kapat', function () { tz.yolla({ t: 'ek', ad: 'ag' }); }); e.dataset.p = 'web'; kutu.appendChild(e); return true; }
    },
    anlik: function (tz, d) { var e = d.ag && tz.arac.sec('[data-p="web"]', tz.kutu); if (e) e.textContent = d.ag.kapali ? 'Web sunucusunu aç' : 'Web sunucusunu kapat'; }
  });
})();
