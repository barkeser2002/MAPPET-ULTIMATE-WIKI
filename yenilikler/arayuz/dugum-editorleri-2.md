# Düğüm (node) editörleri: olay, fonksiyon ve diyalog

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](dugum-editorleri.md) · [sonraki](dugum-editorleri-3.md)

| Alan | Açıklama |
|---|---|
| Başlık (`mappet.gui.nodes.node.title`) | Düğümün başlığı. Her panelde bulunur (`GuiNodePanel` kurucusu). |
| İkili (`mappet.gui.nodes.event.binary`) | Her olay düğümünde bulunur (`GuiEventBaseNodePanel.binary`). İpucu: `mappet.gui.nodes.event.binary_tooltip`. |

Yeni görünümde alanlar kart (card) içinde gruplanır. Kart başlığı, düğüm türünün adıdır (`mappet.gui.node_types.<tür>`). Örnekler:

| Düğüm paneli | Kart başlığı anahtarı |
|---|---|
| `GuiFunctionNodePanel` | `mappet.gui.node_types.function` |
| `GuiListNodePanel` | `mappet.gui.node_types.list` |
| `GuiStringNodePanel` | `mappet.gui.node_types.string` |
| `GuiVoiceAudioNodePanel` | `mappet.gui.node_types.voice_audio` |

## Script API

Editörün script API'si yoktur. 1.3.38 ve üstünde olay ve fonksiyonu scriptten de oluşturabilirsin: [event oluşturma](../../rehberler/icerik-kurulumu/event-olusturma.md).

## Ayarlar ve komutlar

| Ayar yolu | Tür | Varsayılan | Taraf | Açıklama |
|---|---|---|---|---|
| `gui.new_look` (Türkçe: "Yeni görünüm") | boolean | `true` | istemci (`markClientSide` gui kategorisi) | Paneli yeni görünümde açar. Kapalıysa eski görünüm kullanılır. Değişiklik panel bir sonraki açılışta geçerli olur. |

Kod: `Mappet.java` içinde `guiNewLook = builder.getBoolean("new_look", true)`. Sabit: `GuiMappetDashboard.isNewLookEnabled()` (`Mappet.guiNewLook == null || Mappet.guiNewLook.get()`).

## Arayüz nasıl çalışır

Yeni görünüm (Style A) ile eski görünüm arasında iki fark vardır. Her iki görünümde de aynı panel sınıfları kullanılır.
