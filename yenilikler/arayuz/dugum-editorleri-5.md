# Düğüm (node) editörleri: olay, fonksiyon ve diyalog

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](dugum-editorleri-4.md)

| Düğüm (`api/events/nodes`) | Değişiklik | Kullanıcı için etkisi |
|---|---|---|
| `StringNode` | `toLowerCase(Locale.ROOT)` (başlık, günlük); LOWER/UPPER işlemleri hâlâ varsayılan yerel ayarı kullanır (`/* user text */` yorumu) | Kullanıcı metni için bilinçli bırakılmış. Panel alan etiketleri `mappet.gui.nodes.logic.*` anahtarlarında. |
| `VoiceAudioNode` | Ses motoru değişti: `VoiceChatAudioBridge` yerine `ServerAudioPlayer` (`playLocational`, `playStatic`, `playEveryone`). Günlük metni "not played (the sound could not be loaded)" oldu. | Athena Voice Chat artık gerekmez. Ses, Mappet'in kendi ses motoruyla çalınır. |

Panellerde ayrıca:
- `GuiListNodePanel`, `GuiStringNodePanel`, `GuiVoiceAudioNodePanel`, ve diğer düğüm panelleri, alanlarını `addFields(...)` ile kart olarak ekler.
- Diyalog ve görev düğüm panelleri (`client/gui/nodes/dialogues`, `client/gui/nodes/quests`) da aynı `addFields` yolunu kullanır.

## Sınırlar ve dikkat edilecekler

- Yeni görünüm değişikliği yalnızca panel bir sonraki açılışta geçerli olur. Açık panel hemen değişmez.
- Düğüm paneli sınıfı kayıtlı değilse `pickNode` istisna yakalar, `printStackTrace` yazar ve panel açılmaz. Kayıt `GuiEventPanel.PANELS` haritasında yapılır.
- Fonksiyon panelinde `updateSignature()` her çizimde çağrılır. İmza ve tür satırı, düğümün değişmesini beklemeden güncellenir.
- Düğüm metin alanları `100000` karakter sınırına sahiptir (`GuiTextElement`). Kısa alanlar (`1000`) ile karıştırmayın.
- `StringNode` LOWER/UPPER işlemleri kullanıcı metnini yerel ayara göre çevirir. Bu, kasıtlı bir durumdur.
