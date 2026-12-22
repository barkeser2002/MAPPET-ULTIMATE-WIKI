# Script dosyası ve panel ayarları

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 2/6 · [önceki](script-dosyasi.md) · [sonraki](script-dosyasi-3.md)

## Script alanları

| Alan | Tür | Varsayılan | NBT anahtarı | Anlamı |
|---|---|---|---|---|
| `code` | String | `""` (yeni scriptte iskelet) | `Code` (UTF-8 bayt dizisi) | Kaynak kod. `.js` dosyasında tutulur; script'in `.json` ayar dosyasına yazılmaz. `Code` anahtarı panel ile sunucu arasında taşırken kullanılır. |
| `unique` | boolean | `true` | `Unique` | Script bellekte tutulup her çalıştırmada aynı motorla devam eder. `false` ise her çağrıda dosya yeniden okunur ve yeni bir motor kurulur. |
| `globalLibrary` | boolean | `false` | `GlobalLibrary` | Script her şeyden önce yüklenen "genel kütüphane" olur ve diğer bütün scriptlerin başına eklenir. |
| `libraries` | liste (String) | boş liste | `Libraries` (String listesi) | Bu scriptin başına eklenecek script id'leri, verilen sırayla. |

Tüm script alanları varsayılan olarak `unique = true` ve `globalLibrary = false`'tur. Yeni scriptler panelde tek `unique` anahtarıyla başlar.

## Yükleme sırası (sunucu açılışı)

Sunucu açılırken `ScriptManager.initiateAllScripts()` tüm scriptleri okur ve benzersiz olanları şu sırayla başlatır (`ScriptLoadOrder.order`):

1. Önce `globalLibrary = true` olan scriptler, id'ye göre alfabetik.
2. Sonra diğer scriptler, id'ye göre alfabetik.

Bu sıra her açılışta aynıdır. Genel kütüphane başlatılmadan önce başka bir script başlarsa, o script kütüphaneyi kaçırabilir. Bu yüzden genel kütüphaneler önce gelir.

## Kütüphane mantığı

Bir script ilk kez başlarken (`Script.start`) kodu şu sırayla birleştirir:

1. Tüm **genel kütüphaneler** (`globalLibraries`, id sırası).
2. Scriptin **kendi `libraries` listesi**, verilen sırayla.
3. Scriptin kendi kodu, en sonda.
