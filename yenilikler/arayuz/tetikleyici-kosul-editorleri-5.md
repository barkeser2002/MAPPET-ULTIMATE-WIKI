# Tetikleyici ve koşul editörleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](tetikleyici-kosul-editorleri-4.md) · [sonraki](tetikleyici-kosul-editorleri-6.md)

Satır içi kod düzenleyicisinde sağ tık menüsü `GuiScriptPanel.createScriptContextMenu(mc, code)` ile gelir.

Düzenleyicide otomatik tamamlama vardır: `c.` yazınca `IScriptEvent` metotları önerilir. v1.2.486'dan beri satır başında tetikleyiciye uygun hazır kod kalıpları da çıkar. Ayrıntı: [Script editöründe otomatik tamamlama](otomatik-tamamlama.md).

### `voice_audio` — `VoiceAudioTriggerBlock` (yeni motor)

- Ses motoru artık Mappet'in kendi motorudur: `mchorse.mappet.audio.server.ServerAudioPlayer`. Eski Athena Voice Chat köprüsü (`VoiceChatAudioBridge`) kaldırıldı.
- `target` (`TargetMode`, varsayılan `GLOBAL`):
  - `GLOBAL` → `ServerAudioPlayer.playEveryone(string, loop)`. Oyuncu kontrolü yok.
  - Diğer değerler → `context.getPlayer()` `EntityPlayerMP` ise `ServerAudioPlayer.playStatic((EntityPlayerMP) player, string, loop)`. Oyuncu yoksa hiçbir şey olmaz.
- Panelde hedef listesinde yalnız `PLAYER` ve `GLOBAL` açıktır; diğerleri devre dışı bırakılır.
- `string` boşsa hiçbir şey yapılmaz.
- `loop` (`Loop`): NBT'ye yalnız `true` ise yazılır.
- Panel: ses seçici `GuiSoundPicker` ile açılır; döngü ve hedef alanları, sıklık en altta.

Eski `GLOBAL` davranışında `context.server == null` kontrolü ve oyuncu listesinde tek tek döngü vardı; yeni kodda bu yok, `playEveryone` çağrılır.
