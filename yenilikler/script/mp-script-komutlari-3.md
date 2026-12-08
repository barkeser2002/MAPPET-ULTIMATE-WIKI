# /mp script komutları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](mp-script-komutlari-2.md) · [sonraki](mp-script-komutlari-4.md)

## Hata sayacı ve otomatik durdurma

Ayar: `scripts.disable_after_errors` (kategori `scripts`, anahtar `disable_after_errors`). Tür: tam sayı. Varsayılan `0`. Aralık `0`–`1000`. Sunucu ayarı. McLib'de Türkçe başlığı "Hatadan sonra durdur". `0` hiçbir scripti otomatik durdurmaz.

Sayaç davranışı (`ScriptErrorTracker`, sabitler `ScriptManager` içinde):

| Konu | Değer | Kaynak |
|---|---|---|
| İlk tam loglanan hata sayısı | 3 | `ScriptErrorTracker.FULL_LOGS` |
| Sonraki hatalarda özet satırı aralığı | 10 sn | `ERROR_LOG_INTERVAL_MS` |
| Op bildirimi aralığı (script başına) | 5 dk | `ERROR_NOTIFY_INTERVAL_MS` |
| Durdurma penceresi | 60 sn | `ERROR_DISABLE_WINDOW_MS` |
| Saklanan son hata sayısı | 20 | `ScriptErrorTracker.KEPT` |
| Eşik üst sınırı | 1000 | `ScriptErrorTracker.MAX_DISABLE_AFTER` |

Akış:

1. Bir script hata verince `ScriptManager.reportError()` çağrılır ve hata sayılır.
2. Eşik `> 0` ise ve son 60 saniyede hata sayısı eşiğe ulaşırsa script durdurulur. Yalnızca gerçek scriptler durdurulur (`(` ile başlayan geçici kimlikler ve var olmayan kimlikler hariç).
3. Durdurulunca konsola ve op'lara bildirim gider. Mesaj `/mp script enable <id>` komutunu gösterir.
4. Hata ilk 3 kez tam loglanır, sonra 10 saniyede bir özet satırı yazılır.

Scriptler arasında birleşik sayaç yoktur; her script kendi sayacına sahiptir.

## Yeniden yükleme (`scripts.reload_on_change`)

Ayar: `scripts.reload_on_change`. Tür: boolean. Varsayılan `true`. Sunucu ayarı.
