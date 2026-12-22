# Tuş bypass (hotkey override)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](tus-bypass-2.md)

Bir script, oyuncunun Mappet tuş tetikleyicisi (hotkey trigger) atanmış tuşlarını yalnızca o tetikleyiciyi çalıştıracak şekilde "devralabilir". Bu sırada aynı tuşların Minecraft ve diğer modların tuş atamaları (envanter, eşya atma, hotbar, hareket, sprint vb.) çalışmaz. Kullanan: script yazarı (sunucu tarafında oyun modu, yetenek modu vb.). Oyuncu tarafında isteğe bağlı bir kapatma ayarı vardır.

## Nasıl kullanılır

1. Tuş tetikleyicisini tanımla: Sunucu ayarları ekranında **"Tetikleyici kısayol tuşlarını düzenle..."** (`mappet.gui.settings.hotkeys`) düğmesini aç. Her satır bir kısayol tuşu (`Kısayol tuşu`), bir tetikleyici (`Tetikleyici`) ve bir etkinlik koşulu (`Etkin`) içerir.
2. Tuşa basıldığında tetikleyici çalışır. Değişken `key` tuşun kodudur, `down` ise `1` (basıldı) ya da `0` (bırakıldı) değeridir. Tuşu scriptten atamak için: [Kısayol tuşlarını scriptten kurma](kisayol-tuslari.md).
3. `Aç/kapat modu` (toggle) açıksa tuş bırakıldığında da tetikleyici çalışır (`down = 0`). Kapalıysa yalnızca basış gelir.
4. Script içinde `c.getPlayer().setHotkeyOverride(true)` çağır. Sunucu paketi (`PacketHotkeyOverride`) oyuncuya gönderir.
5. Modu kapatmak için `setHotkeyOverride(false)` çağır. Kapatma her zaman uygulanır.

Oyuncunun tuş listesi (`PacketEventHotkeys`) ayrı bir pakettir. Oyuncu sunucuya girerken, `Mappet.settings.hotkeys` listesi boş değilse gönderilir (`EventHandler.java:1373-1375`). Liste sunucu ayarları değiştiğinde de yeniden gönderilir (`ServerHandlerServerSettings.java:34`).
