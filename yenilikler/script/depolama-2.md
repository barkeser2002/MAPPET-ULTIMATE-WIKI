# Script kalıcı depolama (script storage)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](depolama.md) · [sonraki](depolama-3.md)

### `getNumber(String key)` — `IScriptStorage`

- Dönüş: `double`. Anahtar yoksa veya değer sayı değilse `0`.
- Metin olarak saklanmış `"5"` değeri `0` döner.

### `getBoolean(String key)` — `IScriptStorage`

- Dönüş: `boolean`. Anahtar yoksa veya değer `true` değilse `false`.

### `set(String key, Object value)` — `IScriptStorage`

- `value` metin, sayı veya `true`/`false` olmalı. `null` verilirse anahtar silinir (`remove` ile aynı).
- Nesne/dizi gibi başka tür verilirse `IllegalArgumentException`: `Script storage keeps only text, numbers and true/false; save objects as text with JSON.stringify`.
- Limit aşılırsa `IllegalStateException` fırlatır ve hiçbir şey değişmez (bkz. "Sınırlar").
- Dönüş: yok (`void`).

### `has(String key)` — `IScriptStorage`

- Dönüş: `boolean`. Anahtar kayıtlıysa `true` (değeri `null` olamaz, çünkü `null` kaydedilmez).

### `remove(String key)` — `IScriptStorage`

- Anahtarı siler. Anahtar yoksa bir şey yapmaz.

### `getKeys()` — `IScriptStorage`

- Dönüş: `List<String>` — kayıtlı tüm anahtarlar, alfabetik sırada. Liste kopyadır; değiştirmek depolamayı etkilemez.

### `clear()` — `IScriptStorage`

- Bu script'in tüm değerlerini siler.

```js
function main(c)
{
    var storage = c.getStorage();
    var runs = storage.getNumber("runs") + 1;

    storage.set("runs", runs);

    if (!storage.has("first_player"))
    {
        storage.set("first_player", c.getSubject().getName());
    }

    c.send("Bu script " + runs + " kez çalıştı.");
}
```
