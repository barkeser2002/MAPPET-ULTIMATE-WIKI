# Script kalıcı depolama (script storage)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](depolama-3.md)

## Nerede ve ne zaman yazılır

- Veri bellekte tutulur. `set`/`remove`/`clear` yalnızca bellekteki kaydı değiştirir ve "değişti" işaretini koyar.
- Sunucu tick'i her 100 tick'te bir (`EventHandler.onServerTick` içinden `Mappet.scriptStorage.tick()`), değişmiş her kayıt diske yazılır.
- Dünya kapanırken (`Mappet.java`) kalan değişiklikler hemen yazılır.
- Yazma geçici dosya üzerinden yapılır ve sonra asıl dosyanın yerine taşınır; yarıda kalan yazma eski dosyayı bozmaz.
- Yazmadan önce mevcut dosya `.bak` olarak kopyalanır. Boş dosya (çökme kalıntısı) iyi bir yedeğin üzerine yazmaz.
- Script çalışırken diske yazılmaz; yani bir script çöker ya da hata verirse, son 5 saniyedeki değişiklikler kaybolabilir (kayıt flush edilmemişse).

## Sınırlar ve dikkat edilecekler

- Script başına toplam boyut yaklaşık 1 MiB. Boyut, her girdi için `anahtar (UTF-8 bayt) + değerin metni (UTF-8 bayt) + 8 bayt` olarak hesaplanır; tam JSON dosya boyutu ile birebir aynı değildir.
- Limit aşılan `set` çağrısı script hatası üretir ve hiçbir değeri değiştirmez. Script'te bu çağrıyı `try/catch` ile yakalamak isteyebilirsiniz.
- Bir script'in depolaması diğer script'lerden görünmez. Script'ler arası veri paylaşımı için bu depolama uygun değildir (başka bir yol gerekir).
- Script dosyasını yeniden adlandırmak veya taşımak, o script'in eski depolamasını yeni kimlikle ayırır; eski dosya `script_data` klasöründe kalır.
- Sunucu tick'inden önce kapanma, son 5 saniyedeki değişiklikleri kaybettirebilir.
- Dosyanın içeriği bozuksa (geçersiz JSON) depolama boş yüklenir; sonraki yazmada bozuk içerik `.bak` dosyasına alınır. Dosya hiç okunamazsa çağrı script hatası verir.
