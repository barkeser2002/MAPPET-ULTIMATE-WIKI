# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 9/9 · [önceki](repl-belgeler-8.md)

## Sınırlar ve dikkat edilecekler

- REPL çalıştırması sunucuda olur. Sunucu tarafındaki `SCRIPTS` yetkisi olmayan oyuncu REPL'den bir şey çalıştıramaz, komut reddedilir.
- REPL'in `c` ve `s` değişkenleri, o anda REPL açan oyuncunun bağlamıdır; başka bir oyuncu adına çalışmaz.
- Kütüphane penceresi yalnızca uzantısı ana scriptle aynı olan script adlarını gösterir.
- Belge verisi, yalnızca `mappet.api.scripts.user` ve `mappet.api.ui.components`, `mappet.client.gui.utils.graphics` paketlerinden üretilir (Gradle görevinde `-subpackages`). Bu paketler dışındaki sınıflar belgede çıkmaz.
- Belge penceresi ve tamamlama aynı önbelleği paylaşmaz, ama ikisi de veriyi oturumda bir kez okur. `config/mappet/documentation/` klasörüne eklenen dosya bu yüzden oyun yeniden başlayınca görünür.
- REPL'in sunucu ortamı, bir çağrıdan sonra da `print` tanımlı kalır; `print` yeniden tanımlanınca eski `print` `__p__` olarak saklanır.
