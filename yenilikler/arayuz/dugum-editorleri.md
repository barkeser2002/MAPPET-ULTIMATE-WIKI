# Düğüm (node) editörleri: olay, fonksiyon ve diyalog

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](dugum-editorleri-2.md)

Olay (event) ve fonksiyon panelleri, düğümlerden oluşan bir grafik editörüdür. Harita yapımcısı, olayları ve fonksiyonları düğümleri bağlayarak kurar. Sunucu sahibi bu ekranı yalnızca yapılandırma (yeni görünüm) için görür.

## Nasıl kullanılır

1. Panel dashboard'da açılır: olay için "Events" (`mappet.gui.panels.events`), fonksiyon için "Functions" (`mappet.gui.panels.functions`).
2. Sol taraftaki listeden bir olay veya fonksiyon seçilir. Hiçbiri seçili değilken editörün ortasında bilgi yazısı görünür:
   - Olay: "Düzenlemeye başlamak için listeden bir olay seçin veya oluşturun..." (`mappet.gui.nodes.info.select_event`)
   - Fonksiyon: "Düzenlemeye başlamak için soldaki listeden bir fonksiyon seçin veya oluşturun..." (`mappet.gui.functions.info.select`)
3. Grafikte bir düğüme tıklanır. Düğümün ayar paneli sağda açılır (`pickNode`).
4. Düğümün başlığı, alanları ve "Binary" anahtarı paneldeki alanlardan değiştirilir.
5. Kaydetme için panelin üstündeki Kaydet düğmesi kullanılır (bkz. "Arayüz nasıl çalışır").

## Düğüm paneli (her düğüm türü için)

Her düğüm türünün kendi paneli vardır. Kayıt tablosu `GuiEventPanel.PANELS` haritasıdır (`Düğüm sınıfı → Panel sınıfı`). Panel, düğüm tipi ile eşleşen sınıftan oluşturulur ve `set(node)` ile düğüme bağlanır.

| Alan | Açıklama |
|---|---|
| Node / Başlık (`mappet.gui.nodes.node.title`) | Düğümün başlığı. Her panelde bulunur (`GuiNodePanel` kurucusu). |
| Binary (`mappet.gui.nodes.event.binary`) | Her olay düğümünde bulunur (`GuiEventBaseNodePanel.binary`). İpucu: `mappet.gui.nodes.event.binary_tooltip`. |
