# Düğüm (node) editörleri: olay, fonksiyon ve diyalog

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](dugum-editorleri.md) · [sonraki](dugum-editorleri-3.md)

Yeni görünümde alanlar kart (card) içinde gruplanır. Kart başlığı, düğüm türünün adıdır (`mappet.gui.node_types.<tür>`). Örnekler:

| Düğüm paneli | Kart başlığı anahtarı |
|---|---|
| `GuiFunctionNodePanel` | `mappet.gui.node_types.function` |
| `GuiListNodePanel` | `mappet.gui.node_types.list` |
| `GuiStringNodePanel` | `mappet.gui.node_types.string` |
| `GuiVoiceAudioNodePanel` | `mappet.gui.node_types.voice_audio` |

## Script API

Bu konu GUI konusudur; script API'si yoktur.

## Ayarlar ve komutlar

| Ayar yolu | Tür | Varsayılan | Taraf | Açıklama |
|---|---|---|---|---|
| `mappet.config.gui.new_look` (Türkçe: "Yeni görünüm") | boolean | `true` | istemci (`markClientSide` gui kategorisi) | Paneli yeni görünümde açar. Kapalıysa eski görünüm kullanılır. Değişiklik panel bir sonraki açılışta geçerli olur. |

Kod: `Mappet.java` içinde `guiNewLook = builder.getBoolean("new_look", true)`. Sabit: `GuiMappetDashboard.isNewLookEnabled()` (`Mappet.guiNewLook == null || Mappet.guiNewLook.get()`).

## Arayüz nasıl çalışır

Yeni görünüm (Style A) ile eski görünüm arasında iki fark vardır. Her iki görünümde de aynı panel sınıfları kullanılır.

### Olay editörü (`GuiEventPanel`)

- Yeni görünüm: grafik tüm alanı kaplar. Düğüm paneli sağ kenara yaslanır, genişliği `GuiNodePanel.COLUMN_WIDTH` = 250 piksel, üst kenardan başlar, sol kenarında ince çizgi vardır.
- Eski görünüm: düğüm paneli 240 piksel genişliğinde, 16 piksel boşlukla sağa yaslanır.
- Grafik `newLook(this.newLook)` ile yeni görünüme geçirilir.
