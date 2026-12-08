# Tuş bypass (hotkey override)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](tus-bypass-3.md) · [sonraki](tus-bypass-5.md)

Oyun içinde iş akışı (`KeyboardHandler`):
- Sunucu `PacketHotkeyOverride(true)` gönderir. İstemci `ClientHandlerHotkeyOverride` içinde ayarı kontrol eder. Ayar kapalıysa paket yok sayılır.
- `KeyboardHandler.override = true` olur. Ekran açık değilse `suppressHotkeys()` çalışır: tuş tetikleyicisi atanmış her tuşun `KeyBinding` durumu bırakılır ve bekleyen basışlar temizlenir.
- Her istemci oyuncu tick'inde (`EventHandler.java:1842`, `1869`) `applyOverride()` çağrılır. Ekran kapanırsa tuşlar yeniden tutulur.
- En yüksek öncelikli `KeyInputEvent` dinleyicisi (`onKeyPressOverride`) tuş basışını diğer modlardan önce geri alır.
- Tuş basışı sunucuya `PacketEventHotkey(keycode, down)` olarak gönderilir (`handleKeys`). Sunucu `TriggerHotkeys.execute` ile tetikleyiciyi çalıştırır.
- Mappet'in dört kendi tuş atamasında (panel, günlük, script çalıştır, öğe editörü) tuş tutulmaz, bunlar çalışmaya devam eder.
- Oyuncu sunucudan çıkınca istemcideki `override` sıfırlanır (`RegisterHandler.java:115`). Ölüm ve boyut değişikliği bayrağı silmez.

## Sınırlar ve dikkat edilecekler

- Tuş tetikleyicisi atanmış her tuş tutulur, tetikleyicinin `Etkin` koşulu sağlanmasa bile. Koşul yalnızca sunucuda kontrol edilir (`TriggerHotkey.execute`).
- Oyuncu hareketi (W/A/S/D) yalnızca tetikleyici atanmışsa engellenir. Hareket atanmamışsa vanilla yürüyüş çalışmaya devam eder.
- Oyun modunu kapatmayı unutma: `setHotkeyOverride(false)` çağrılmazsa oyuncu tuşlarını kaybeder. Oyuncu sunucudan çıkınca sunucu kaydı silinir, istemci de `override`'ı sıfırlar.
- Yeniden bağlanan oyuncu için override kendiliğinden geri gelmez. Giriş tetikleyicisinde yeniden çağır (örnek 3).
