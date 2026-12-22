# Rehber: Java Timer ile gerçek zamanlı döngü

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](java-timer.md)

Kurallar:

- Timer görevi sunucunun ana iş parçacığında çalışmaz. Oyuncu, dünya, state ve arayüz çağrılarını oradan yapmak çökme ya da bozuk veriyle sonuçlanabilir. Her işi `addScheduledTask` ile ana iş parçacığına gönder. Gerçek sunucuda bu yöntemin adı karışıktır (1.12.2'de `func_152344_a`), bkz. [Minecraft nesneleri](../java/minecraft-nesneleri.md). `sdaw.js` yalnızca okunur adı dener.

- Timer'ı mutlaka durdur: menü kapanınca, oyuncu çıkınca, yeniden başlatmadan önce. Durdurulmayan Timer sunucu kapanana kadar çalışır.
- Kayıt tablosu (`LOOPS`) üst seviye değişkendir; scriptin ayar dosyasında Unique açık olmalı, bkz. [ayar dosyası](../temeller/ayar-dosyasi.md).

Ne zaman kullanma: tick hassasiyeti yetiyorsa `scheduleScript` her zaman daha güvenlidir; iş parçacığı sorunu yoktur ve sunucu kapanınca kendiliğinden biter. Arşivdeki `sdaw.js` mana döngüsü `scheduleScript("fn", 20)` ile de yazılabilir.

`java.util.Timer` ve `TimerTask` sınıf süzgecinin izin listesindedir. Timer'ın iş parçacığı da script sınırlarına uyar; ayrıntı [güvenlik sayfasında](../../guvenlik/index.md) ve [Java sınıfları](../java/java-type.md) rehberinde.

Kaynak scriptler: `sdaw.js`, `amasyalielleme.js`, `eldrixkilik.js`, `ellemeyin.js`
