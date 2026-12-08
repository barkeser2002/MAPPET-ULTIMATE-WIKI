# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](require-4.md)

| Konu | Kütüphane (`libraries` / `globalLibrary`) | `require()` modülü |
|---|---|---|
| Yenileme | Global kütüphane değişince tüm scriptler yeniden başlar (`reload`). | Modül değişince, onu kullanan script `/mp script reload` ile yeniden başlar. |

Kısaca: büyük ortak kod ve her yerde gereken tanımlar için kütüphane; isim alanı ayrı, paylaşımlı yardımcılar için `require`.

## Sınırlar ve dikkat edilecekler

- Modül adı bir dosya adı gibi çözülür; kökten dışarı çıkılamaz (`PathGuard`, `ScriptManager.getScriptFile`).
- `require` edilen modül kodu script ile aynı sandbox motorunda çalışır; ek yetki vermez.
- Bir modül dosyasını değiştirince, onu kullanan **unique** script kendiliğinden yeniden okunmaz: `changedOnDisk` yalnız scriptin kendi dosyasına bakar. Modül değişikliği için `/mp script reload` kullan.
- Önbellek scripte özel olduğu için, aynı modül iki scriptte iki kez çalışır; modülde yan etkili durum (global sayaç gibi) tutma.
- `require` ilk fabrika kaydını tutar (`hasOwnProperty` kontrolü): aynı ad iki kez tanımlanırsa ilk kalır.
- Tek satır yorumdaki ya da metindeki `require('x')` de toplamaya girer (regex yorumları ayırmaz). Gereksiz modül yüklenebilir; yine de 64 sınırına sayılır.
- Kotlin ve `.kts` scriptlerinde `require` toplanmaz (`modules = !isKotlin && ... "js"`).
- Modül kodu da `ScriptIntegrityGate` ve imza taramasından geçer; onaysız modül enforce modunda çalışmaz.
