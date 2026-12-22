# İçerik paketi: /mp pack export ve /mp pack import

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](icerik-paketi-3.md)

| Sebep | Metin |
|---|---|
| Geçersiz yol / izinsiz tür / izinsiz uzantı | `(not a content file)` |
| Çok büyük girdi ya da toplam üst sınır | `(too big)` |
| Girdi sayısı aşıldı | `(too many entries)`, import burada durur |

Yol güvenliği: `..`, `.`, boş parça, mutlak yol, nokta ile başlayan parça ve `\0` reddedilir. Hedef yol `PathGuard.resolve` ile veri klasörünün içinde kalır.

## Panel karşılığı

Yok. `network/server/content/` ve `network/client/content/` altındaki sınıflar panelin içerik düzenleme/senkron paketleridir (`PacketContent*`). Pack ya da zip ile ilgili kod içermezler. Pack yalnız konsol komutudur.

## Sınırlar ve dikkat edilecekler

- Yalnız sunucu konsolundan çalışır. Oyuncu ya da komut bloğu yetkisiyle çalışmaz (`security.console_only`).
- Dünya yüklü değilse `pack.no_world`.
- `export` mevcut zip'in üzerine sessizce yazar.
- Import yalnız `scripts/` için yeniden yükleme çağırır. Diğer türlerde gerek yoktur: içerik her istendiğinde dosyanın değişme tarihine bakılır (`BaseManager`), yeni dosya bir sonraki kullanımda okunur.
- Import `pack.json` içindeki `types` alanını kullanmaz.
- Import sırasında yazılan dosyalar hemen gelir; yarım kalan bir import (ör. 10000 girdi aşımı) önceki girdileri geri almaz.
- Export tüm dosyaları belleğe alır (`ByteArrayOutputStream`). Çok büyük içerikte bellek tüketir ve sonra import'ta 64 MiB sınırına takılabilir.
- `overwrite` ile hedefteki script'ler de değişir ve onaysız döner. Onay gerekir.
- Dil dosyasındaki yardım metni (`mappet.commands.mp.pack.import`, en_US ve tr_TR) "içe aktarılan script'ler onaylanır" diyor. Kod bunun tersini yapar (onaylanmaz). Kod esas alındı; metin düzeltilmeli.
