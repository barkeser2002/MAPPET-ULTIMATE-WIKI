# Tetikleyici ve koşul editörleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](tetikleyici-kosul-editorleri-4.md) · [sonraki](tetikleyici-kosul-editorleri-6.md)

Düzenleyicide otomatik tamamlama: `GuiTextEditor.completion(Map<String, String>)` ile `c` değişkeni ve tipi (`IScriptEvent`) önerilir. Üyelerin listesi bu sınıfın kendi tamamlama altyapısından gelir (`client/gui/scripts/utils/completion/`); bu bölümde üye listesi yazılmamıştır.

### `voice_audio` — `VoiceAudioTriggerBlock` (yeni motor)

- Ses motoru artık Mappet'in kendi motorudur: `mchorse.mappet.audio.server.ServerAudioPlayer`. Eski Athena Voice Chat köprüsü (`VoiceChatAudioBridge`) kaldırıldı.
- `target` (`TargetMode`, varsayılan `GLOBAL`):
  - `GLOBAL` → `ServerAudioPlayer.playEveryone(string, loop)`. Oyuncu kontrolü yok.
  - Diğer değerler → `context.getPlayer()` `EntityPlayerMP` ise `ServerAudioPlayer.playStatic((EntityPlayerMP) player, string, loop)`. Oyuncu yoksa hiçbir şey olmaz.
- Panelde hedef listesinde yalnız `PLAYER` ve `GLOBAL` açıktır; diğerleri devre dışı bırakılır.
- `string` boşsa hiçbir şey yapılmaz.
- `loop` (`Loop`): NBT'ye yalnız `true` ise yazılır.
- Panel: ses seçici `GuiSoundOverlayPanel` ile açılır; döngü ve hedef alanları, sıklık en altta.

Eski `GLOBAL` davranışında `context.server == null` kontrolü ve oyuncu listesinde tek tek döngü vardı; yeni kodda bu yok, `playEveryone` çağrılır.
