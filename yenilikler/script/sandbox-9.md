# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 9/9 · [önceki](sandbox-8.md)

Oyuncular ve op'lar bu ayarları oyun içinden değiştiremez.

## Sınırlar ve dikkat edilecekler

- **`log` kipi sınır değildir.** `ScriptSandbox: log` iken hiçbir şey engellenmez; yalnızca loglanır. Sunucu yeniden başlatıldıktan sonra kip `log` ise script'iniz "çalışıyor" görünür ama dosya yazımı yine de yapılmış olabilir.
- **`ScriptSandbox: off` tüm hapisi kapatır.** Tek oyunculuda her dünya açılışında hapis yeniden kurulur ve kapalı dünyada devre dışı kalır.
- **`java.io.File` izinlidir** (geçici dosya temizliği için). Silme yeteneği buradan gelir; yazma ve silme yollar hapisle sınırlıdır.
- **Sınıf filtresi tek başına yeterli değildir.** Yazma, süreç ve ağ gibi yetenekleri ayrıca hapis denetler. Bu yüzden izin listesine bir sınıf eklemek güvenli değildir.
- **Ham nesne kullanımı ölçülür, yasaklanmaz.** `getMinecraft*` çağrısı yapan script'i bulmak için `rawusage` tablosuna bakın; yasak kararı bu tabloya göre verilir.
- **`ScriptSanitizer` ES6 modunda açar.** Motor `--language=es6` ile kurulur, bu yüzden `let` ve `const` çalışır. Bu wiki'deki örnekler ES5 (`var`, `function`) ile yazılmıştır; uyumluluk için ES5 kullanın.
- **Engelleme `SecurityException` fırlatır.** Script'in bir kısmı bu hatayı yakalamazsa kalan kod çalışmaz; log satırını okuyun.
