# Script kalıcı depolama (script storage)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](depolama-2.md)

Bir script'in kendi kayıtlı değerlerini (sayaç, son oyuncu, ayar gibi) sunucu yeniden başlasa bile saklamasını sağlar. Kullanan: harita yapımcısı (script yazan) ve sunucu sahibi (dosyaların yerini bilmesi gerekir). Her script'in verisi diğer script'lerden ayrıdır.

## Nasıl kullanılır

- Depolama yalnızca kayıtlı bir script'in içinden kullanılabilir (script dosyası olarak tanımlanmış olmalı).
- Inline tetikleyici kodu ve REPL'de `c.getStorage()` çağrısı hata verir: `Only a saved script has storage (not inline trigger code or the REPL)`.
- Dünya çalışmıyorken de hata verir: `Script storage is only there while a world is running`.
- Depolama, script ilk kez `c.getStorage()` çağırdığında diskten yüklenir; sonraki çağrılar aynı kaydı kullanır.
- Her script kendi kimliğiyle (`c.getScript()`) eşleşir; aynı dünyada iki script birbirinin değerini okuyamaz.

## Script API

### `getStorage()` — `IScriptEvent` (c)

- Dönüş: `IScriptStorage` (bu script'in depolaması).
- Yalnızca kayıtlı script'te çalışır, aksi halde `IllegalStateException` fırlatır (yukarıdaki mesajlar).

### `get(String key)` — `IScriptStorage`

- Dönüş: `Object` — metin, sayı (JS'te number) veya `true`/`false`. Anahtar yoksa `null`.

### `getString(String key)` — `IScriptStorage`

- Dönüş: `String`. Anahtar yoksa boş metin `""`.
- Sayı kayıtlıysa metne çevrilir. Sayılar ondalıklı saklandığı için `5` değeri `"5.0"` olarak gelir; sayı için `getNumber` kullanın.

### `getNumber(String key)` — `IScriptStorage`

- Dönüş: `double`. Anahtar yoksa veya değer sayı değilse `0`.
- Metin olarak saklanmış `"5"` değeri `0` döner.

### `getBoolean(String key)` — `IScriptStorage`

- Dönüş: `boolean`. Anahtar yoksa veya değer `true` değilse `false`.
