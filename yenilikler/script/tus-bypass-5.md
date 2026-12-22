# Tuş bypass (hotkey override)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](tus-bypass-4.md)

- `isHotkeyOverride()` yalnızca sunucunun gönderdiği son değeri söyler. Oyuncu "Sunucu tuşlarımı devralabilsin" seçeneğini kapattıysa tuşlar tutulmaz, fakat `isHotkeyOverride()` `true` dönebilir.
- Java'nın doğrudan `Keyboard.isKeyDown()` okuyan modları etkilenmez.
- 1.3.13'ten beri fare düğmeleri de tetikleyici olabilir ve bypass onları da tutar (orta düğme `-98`, yan düğmeler `-97` ve `-96`). Tekerlek çevirme kapsam dışıdır.
- Sunucu durduğunda (`Mappet.java:801`) tüm kayıtlar temizlenir.
- Override `HotkeyOverrides` içinde tutulur, diske kaydedilmez. Kalıcı mod için script oyuncu durumunu (`getStates()`) kullanmalıdır.
- Eski Mappet sürümlerinde bu metot yoktur. Gerekirse `try { c.getPlayer().setHotkeyOverride(true); } catch (e) {}` kullanılabilir.
