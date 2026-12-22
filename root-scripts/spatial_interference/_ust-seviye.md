# spatial_interference.js — üst seviye kod

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   SPATIAL INTERFERENCE SCREEN   v1.0   (Mappet Script)
//   Mekânsal Parazit Sistemi   -   Giriş fonksiyonu: main
//
//   Bir oyuncu tanımlı bir mekâna ayak bastığında ekranında parazitler,
//   değişik/tuhaf sesler ve kod hataları belirir. Mekâna ne kadar derine
//   girerse (merkeze yaklaştıkça) parazit o kadar şiddetlenir.
//
//   NE YAPAR?
//   * EKRAN PARAZİTİ : Kısa süreli tam ekran bozulmalar: statik, bant kayması,
//                      sahte hata terminali, "SİNYAL KAYBI" kutusu, kod yağmuru.
//   * SES            : Dijital statik çıtırtıları, uğultu, elektrik çarpması,
//                      tersine akan ses, portal uğultusu.
//   * KOD HATALARI   : Sohbette/action bar'da/başlıkta sahte hata mesajları
//                      (NullPointerException, SEGFAULT, "sinyal bütünlüğü %41" ...).
//   * TİTREME        : Kamera hafifçe sarsılır.   * BULANTI : isteğe bağlı.
//   * PARÇACIK       : Etrafta kıvılcım / portal parçacıkları.
//   * Mekâna girişte ve çıkışta özel efekt (başlık + ses + hata).
//
//   KURULUM
//   1) Mappet Dashboard > Scripts: "spatial_interference" adında yeni script aç,
//      bu dosyanın tamamını yapıştır (UTF-8).
//   2) YETKILILER listesine kendi adını yaz. "main" fonksiyonunu bir komut / item /
//      tuşa bağla: yönetim panelini açar. Panelden bölge oluştur, ayarla, test et.
//   3) (Önerilir) "baslat" fonksiyonunu "Oyuncu girişi" tetikleyicisine bağla:
//      sunucu yeniden başlasa bile sistem otomatik çalışmaya devam eder.
```
