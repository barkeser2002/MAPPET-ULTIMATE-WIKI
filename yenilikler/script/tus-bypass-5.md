# Tuş bypass (hotkey override)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](tus-bypass-4.md)

- `isHotkeyOverride()` yalnızca sunucunun gönderdiği son değeri söyler. Oyuncu "Sunucu tuşlarımı devralabilsin" seçeneğini kapattıysa tuşlar tutulmaz, fakat `isHotkeyOverride()` `true` dönebilir.
- Java'nın doğrudan `Keyboard.isKeyDown()` okuyan modları etkilenmez.
- Fare tuşları ve tekerlek kapsam dışıdır. Tetikleyiciler yalnızca klavye ile çalışır.
- Sunucu durduğunda (`Mappet.java:801`) tüm kayıtlar temizlenir.
- Override `HotkeyOverrides` içinde tutulur, diske kaydedilmez. Kalıcı mod için script oyuncu durumunu (`getStates()`) kullanmalıdır.
- Eski Mappet sürümlerinde bu metot yoktur. Gerekirse `try { c.getPlayer().setHotkeyOverride(true); } catch (e) {}` kullanılabilir.
