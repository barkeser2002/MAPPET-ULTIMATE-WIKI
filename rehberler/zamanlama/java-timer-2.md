# Rehber: Java Timer ile gerçek zamanlı döngü

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](java-timer.md)

- Timer'ı mutlaka durdur: menü kapanınca, oyuncu çıkınca, yeniden başlatmadan önce. Durdurulmayan Timer sunucu kapanana kadar çalışır.
- Kayıt tablosu (`LOOPS`) üst seviye değişkendir; scriptin ayar dosyasında Unique açık olmalı, bkz. [ayar dosyası](../temeller/ayar-dosyasi.md).

Ne zaman kullanma: tick hassasiyeti yetiyorsa `scheduleScript` her zaman daha güvenlidir; iş parçacığı sorunu yoktur ve sunucu kapanınca kendiliğinden biter. Arşivdeki `sdaw.js` mana döngüsü `scheduleScript("fn", 20)` ile de yazılabilir.

Güvenlik yaması açısından `java.util.*` izinli sınıflardandır, ama `java.lang.Thread` engellidir; ayrıntı [güvenlik sayfasında](../../guvenlik/index.md) ve [Java sınıfları](../java/java-type.md) rehberinde.

Kaynak scriptler: `sdaw.js`, `amasyalielleme.js`, `eldrixkilik.js`, `ellemeyin.js`
