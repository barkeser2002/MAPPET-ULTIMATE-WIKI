# Script kalıcı depolama (script storage)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](depolama-2.md) · [sonraki](depolama-4.md)

Nesne saklamak için `JSON.stringify` / `JSON.parse` kullanın:

```js
var list = [];

if (storage.has("list"))
{
    list = JSON.parse(storage.getString("list"));
}

list.push("abc");
storage.set("list", JSON.stringify(list));
```

## Değer türleri

| JS değeri | Kaydedilen | Geri okunan |
|---|---|---|
| metin (`String`) | metin | `get` ve `getString` ile metin |
| sayı (`number`) | `double` olarak | `get` ile sayı; `getNumber` ile sayı; `getString` ile metin |
| `true` / `false` | `Boolean` | `get` ve `getBoolean` ile |
| `null` | kaydedilmez, siler | `get` → `null` |
| `char` (Java tarafında) | metin olarak | metin |
| nesne, dizi, fonksiyon | kaydedilmez, hata verir | — |

## Ayarlar ve komutlar

Bu depolama için McLib ayar ekranında veya komutta bir ayar bulunmadı (kodda ayar anahtarı yok; `LIMIT` ve flush süresi sabittir).

| Ne | Değer | Kaynak |
|---|---|---|
| Script başına üst sınır | 1 MiB (1 048 576 bayt), `ScriptStorage.LIMIT` | `ScriptStorage.java` |
| Diske yazma aralığı | 100 sunucu tick'i (yaklaşık 5 saniye) | `ScriptStorage.java` (`FLUSH_TICKS`) |
| Dünya kapanınca | Bekleyen tüm değişiklikler hemen yazılır | `Mappet.java` (flush, `scriptStorage = null`) |
| Dosya yeri | `<dünya>/mappet/script_data/<script-id>.json` | `Mappet.java` (`new File(mappetWorldFolder, "script_data")`) |
| Yedek | `<script-id>.json.bak` (yazmadan önceki içerik) | `AtomicFiles.writeKeepingBackup` |
