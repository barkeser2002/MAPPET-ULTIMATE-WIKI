# Script kalıcı depolama (script storage)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](depolama-3.md) · [sonraki](depolama-5.md)

## Nerede ve ne zaman yazılır

- Veri bellekte tutulur. `set`/`remove`/`clear` yalnızca bellekteki kaydı değiştirir ve "değişti" işaretini koyar.
- Sunucu tick'i her 100 tick'te bir (`EventHandler.onServerTick` içinden `Mappet.scriptStorage.tick()`), değişmiş her kayıt diske yazılır.
- Dünya kapanırken (`Mappet.java`) kalan değişiklikler hemen yazılır.
- Yazma geçici dosya üzerinden yapılır ve sonra asıl dosyanın yerine taşınır; yarıda kalan yazma eski dosyayı bozmaz.
- Yazmadan önce mevcut dosya `.bak` olarak kopyalanır. Boş dosya (çökme kalıntısı) iyi bir yedeğin üzerine yazmaz.
- Script çalışırken diske yazılmaz. Script'in hata vermesi yapılan değişiklikleri silmez; değerler bellekte kalır ve sonraki yazmada diske gider. Yalnız sunucu çökerse ya da zorla kapatılırsa son yazmadan sonraki (en çok 5 saniyelik) değişiklikler kaybolur.
