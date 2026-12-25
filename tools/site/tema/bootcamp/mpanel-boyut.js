/* Mappet Bootcamp: panel kopyasının Boyutlar bölümü ve oyundaki boyut yazısı.
   Alan adları Mappet'in Türkçe dil dosyasındadır; gerçek panelde bunlardan başka görünüş ve arazi alanları da vardır.
   Kurallar boyut.js'tedir. mpanel.js'i genişletir. */
(function () {
  'use strict';

  var P = window.BootMPanel, K = window.Kayit;
  if (P && K) {
    var yap = P.arac.yap;
    var ORTAM = { surface: 'Yeryüzü', nether: 'Nether', end: 'End' }, URETEC = { 'void': 'Boşluk', layered: 'Katmanlı', overworld: 'Ana dünya', flat: 'Düz', nether: 'Nether', end: 'End' };

    var kart = function (f, baslik) { var k = yap('section', 'mp-kart'); k.append(yap('h3', '', baslik)); f.append(k); return k; };
    /** Panelin üstündeki uyarılar: ayrılmış numara, çakışan numara, zeminsiz boşluk. */
    var uyarilar = function (l, ad) {
      var v = l[ad], s = [];
      if (v.kimlik === -1 || v.kimlik === 0 || v.kimlik === 1) s.push('Ayrılmış boyut kimlikleri -1, 0 ve 1 kullanılamaz.');
      if (Object.keys(l).some(function (a) { return a !== ad && l[a].kimlik === v.kimlik; })) s.push(v.kimlik + ' kimliğini başka bir Mappet boyutu kullanıyor.');
      if (v.uretec === 'void' && !v.platform) s.push('Boşluk hazır ayarında doğma platformu yok. Varış noktasının güvenli olduğundan emin olun.');
      return s;
    };

    P.FORM.dimensions = {
      // Oynat simgesi gerçek panelde de bu komutu yollar.
      ilk: K.boyut, calistir: ['Bu boyuta ışınlan', 'mp dimension tp'],
      ciz: function (f, v, ad) {
        var self = this, l = this.v.dimensions, u = yap('p', 'mp-neden'), k;
        Object.keys(l).forEach(function (a) { K.doldur(l[a], K.boyut()); }); K.boyutKimlik(l);
        function yaz() { var s = uyarilar(l, ad); u.textContent = s.length ? 'Uyarılar: ' + s.join(' ') : 'Engelleyici bir sorun bulunmadı.'; u.classList.toggle('mp-iyi', !s.length); }
        yaz(); f.append(u, yap('p', 'mp-bos', '▶ düğmesi kaydeder ve /mp dimension tp komutuyla seni bu boyuta götürür. Geri dönmek için sohbete /mp dimension back yaz. Oyuncuları script götürür.'));
        k = kart(f, 'Kimlik ve yaşam döngüsü');
        this.formCiz(k, [['baslik', 'Başlık', 'yazi'], ['kimlik', 'Boyut kimliği', 'sayi'], ['etkin', 'Etkin', 'evet'], ['acilis', 'Sunucu açılışında başlat', 'evet'], ['yuklu', 'Yüklü tut', 'evet']], v, null, yaz);
        k = kart(f, 'Sağlayıcı ve üretim');
        this.formCiz(k, [['ortam', 'Ortam', 'secim', ORTAM], ['uretec', 'Üreteç', 'secim', URETEC], ['dogulur', 'Burada yeniden doğulabilir', 'evet']], v, null, yaz);
        var o = k.querySelector('[data-p="alan/ortam"]');      // ortamın önerdiği varsayılan: Nether ve End'de yeniden doğulmaz
        if (o) o.addEventListener('change', function () { v.dogulur = v.ortam === 'surface'; self.degisti(); self.ciz(); });
        k = kart(f, 'Doğma noktası ve zaman');
        this.formCiz(k, [['x', 'Doğma X', 'sayi'], ['y', 'Doğma Y', 'sayi'], ['z', 'Doğma Z', 'sayi'], ['platform', 'Doğma platformu oluştur', 'evet']], v, null, yaz);
        k = kart(f, 'Boyut kuralları');
        this.formCiz(k, [['koruGecersiz', 'keepInventory kuralını geçersiz kıl', 'evet'], ['koru', 'Envanteri koru', 'evet'], ['kir', 'Blok kırmaya izin ver', 'evet'], ['koy', 'Blok koymaya izin ver', 'evet']], v);
        k = kart(f, 'Boyut olayları');
        this.formCiz(k, [['ilkGiris', 'İlk giriş tetikleyicisi', 'tetik'], ['giris', 'Giriş tetikleyicisi', 'tetik'], ['cikis', 'Çıkış tetikleyicisi', 'tetik'], ['yenidenDogma', 'Yeniden doğma tetikleyicisi', 'tetik']], v);
      }
    };
  }

  (window.BootEk = window.BootEk || []).push({
    anlik: function (tz, d) {
      var oyun = tz.arac.sec('.oyun', tz.kutu), y = tz.boyutYazisi, b = d.boyut;
      if (d.bloklar) d.bloklar.bos = !!(b && b.bos);
      if (!y) { if (!b) return; y = tz.boyutYazisi = tz.arac.yap('div', 'by-ad'); oyun.appendChild(y); }
      y.hidden = !b; if (b) y.textContent = 'Boyut: ' + (b.ad || b.no);
    },
    kur: function (tz) { if (tz.boyutYazisi) tz.boyutYazisi.hidden = true; }
  });
})();
