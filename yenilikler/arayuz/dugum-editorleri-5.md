# Düğüm (node) editörleri: olay, fonksiyon ve diyalog

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](dugum-editorleri-4.md) · [sonraki](dugum-editorleri-6.md)

| Düğüm (`api/events/nodes`) | Değişiklik | Kullanıcı için etkisi |
|---|---|---|
| `EntityNode` | `toLowerCase(Locale.ROOT)` | Düğüm başlığı ve günlük metni dil ayarından bağımsız. |
| `ListNode` | `toLowerCase(Locale.ROOT)`; panel alan adları `mappet.gui.nodes.logic.*` anahtarlarına taşındı (önceden İngilizce "Value", "Extra" yazıyordu; şimdi "Değer", "Ek değer" yazar) | Liste işlemi adları ve alan etiketleri çevrilebilir. |
| `MathNode` | `toLowerCase(Locale.ROOT)` | Aynı. |
| `NbtNode` | `toLowerCase(Locale.ROOT)` | Aynı. |

| Düğüm (`api/events/nodes`) | Değişiklik | Kullanıcı için etkisi |
|---|---|---|
| `StringNode` | `toLowerCase(Locale.ROOT)` (başlık, günlük); LOWER/UPPER işlemleri hâlâ varsayılan yerel ayarı kullanır (`/* user text */` yorumu) | Kullanıcı metni için bilinçli bırakılmış. Panel alan etiketleri `mappet.gui.nodes.logic.*` anahtarlarında. |
| `VoiceAudioNode` | Ses motoru değişti: `VoiceChatAudioBridge` yerine `ServerAudioPlayer` (`playLocational`, `playStatic`, `playEveryone`). Günlük metni "not played (the sound could not be loaded)" oldu. | Athena Voice Chat artık gerekmez. Ses, Mappet'in kendi ses motoruyla çalınır. v1.2.492'den beri ses adı elle yazılmaz, paneldeki "Bir ses olayı seç..." düğmesiyle ses seçiciden seçilir. |

Panellerde ayrıca:
- `GuiListNodePanel`, `GuiStringNodePanel`, `GuiVoiceAudioNodePanel`, ve diğer düğüm panelleri, alanlarını `addFields(...)` ile kart olarak ekler.
- Diyalog ve görev düğüm panelleri (`client/gui/nodes/dialogues`, `client/gui/nodes/quests`) da aynı `addFields` yolunu kullanır.
