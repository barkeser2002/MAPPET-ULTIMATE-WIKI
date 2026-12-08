# Varlık, oyuncu ve NPC script API'si: Aralık 2026 değişiklikleri

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](varlik-degisiklikleri.md) · [sonraki](varlik-degisiklikleri-3.md)

### `playAudio(String, double)`, `playAudio(String, double, boolean)`, `playStaticAudio(String)`, `playStaticAudio(String, boolean)`, `stopAudio(String)` — davranış değişti

- Hepsi artık Athena Voice Chat yerine Mappet'in kendi ses motorunu kullanır (`ServerAudioPlayer`). Ses sunucuda OGG'ye çevrilip oyunculara Mappet'in kendi aktarımıyla gönderilir.
- Eski imzalar korunur. Kısa sesler önceden gönderilir, `mappet.loadAudio(...)` ile önceden yükleme yapılabilir.
- Voice chat modu ve `integrations.voicechat_integration` ayarı artık gerekmez. Ayrıntı: [Çalan sesi script ile kontrol](ses-kontrol.md), [ses hazırlama ve hata okuma](ses-hazirlama.md).

### `setHotkeyOverride(boolean enabled)` ve `isHotkeyOverride()` — `IScriptPlayer`

- Yeni. Hotkey tetikleyicisi olan tuşları yalnızca Mappet tetikleyicisine verir. `isHotkeyOverride()` sunucunun son gönderdiği değeri döndürür.
- Ayrıntı: [Tuş bypass](tus-bypass.md).

### `executeCommand(String command)` — `ScriptEntity`, `ScriptPlayer` (NPC ve oyuncu dahil) — davranış değişti

- Eskiden komut doğrudan sunucu komut yöneticisine gidiyordu. Artık önce `MappetCommandGuard.permits(command)` kontrolünden geçer. Engellenen komut sessizce çalıştırılmaz ve metot hiçbir şey yapmadan döner.
- Engellenen kök komutlar (`MappetCommandGuard.BLOCKED`): `op`, `deop`, `whitelist`, `ban`, `ban-ip`, `banip`, `pardon`, `pardon-ip`, `pardonip`, `stop`, `save-off`, `saveoff`, `reload`, `restart`.
- `execute` ile sarmalanmış komutlar da kontrol edilir (`/execute @p ~ ~ ~ op X` engellenir). Derinlik 8'i aşan iç içe `execute` da engellenir.
