# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](require-5.md)

## Sınırlar ve dikkat edilecekler

- Modül adı bir dosya adı gibi çözülür; kökten dışarı çıkılamaz (`PathGuard`, `ScriptManager.getScriptFile`).
- `require` edilen modül kodu script ile aynı sandbox motorunda çalışır; ek yetki vermez.
- Bir modül dosyasını değiştirince, onu kullanan **unique** script kendiliğinden yeniden okunmaz: `changedOnDisk` yalnız scriptin kendi dosyasına bakar. Modül değişikliği için `/mp script reload` kullan.
- Önbellek scripte özel olduğu için, aynı modül iki scriptte iki kez çalışır; modülde yan etkili durum (global sayaç gibi) tutma.
- `require` ilk fabrika kaydını tutar (`hasOwnProperty` kontrolü): aynı ad iki kez tanımlanırsa ilk kalır.
- Tek satır yorumdaki ya da metindeki `require('x')` de toplamaya girer (regex yorumları ayırmaz). Gereksiz modül yüklenebilir; yine de 64 sınırına sayılır.
- Kotlin ve `.kts` scriptlerinde `require` toplanmaz (`modules = !isKotlin && ... "js"`).
- Modül kodu da `ScriptIntegrityGate` ve imza taramasından geçer; onaysız modül enforce modunda çalışmaz.
