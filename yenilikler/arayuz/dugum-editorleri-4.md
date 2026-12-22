# Düğüm (node) editörleri: olay, fonksiyon ve diyalog

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](dugum-editorleri-3.md) · [sonraki](dugum-editorleri-5.md)

### Kaydetme

Yeni görünümde kayıt durumu ve Kaydet düğmesi üst çubuktadır. Olay editöründe Çalıştır düğmesi önce kaydeder, sonra `/mp event trigger <oyuncu-uuid> <olay-id>` komutunu gönderir. Fonksiyon editöründe Çalıştır, `/mp function debug <oyuncu-adı> <fonksiyon-id> [test verisi]` komutunu gönderir.

**Bu sürümde çalışmaz:** `/mp` komutuna `function` alt komutu eklenmemiş (`CommandMappet`), sohbette yalnız hata görünür. Fonksiyonu scriptten [`c.executeFunction`](../../api/IScriptEvent/executeFunction.md) ile dene.

## Fonksiyon düğümü paneli (`GuiFunctionNodePanel`)

Fonksiyon düğümü (`FunctionNode`) başka bir fonksiyonu çağırır. Panel şu alanları içerir:

| Alan | Anahtar | Açıklama |
|---|---|---|
| Fonksiyon seçici | `mappet.gui.overlays.function` ("Bir fonksiyon seç...") | Düğmeye tıklanınca fonksiyon seçici açılır (`GuiMappetUtils.openPicker(ContentType.FUNCTION, ...)`). Etiket boşken `mappet.gui.functions.select` ("Fonksiyon seçin") yazar; doluyken fonksiyon kimliğini gösterir. |
| Özel veri | `mappet.gui.nodes.event.data` | Tam pencere metin alanı. İpucu: `mappet.gui.nodes.event.data_tooltip`. |
| Çıktı anahtarı | `mappet.gui.functions.output_key` | Sonucun yazılacağı yerel değişken adı. |
| İptal | `mappet.gui.nodes.event.cancel` | Düğümün `cancel` alanı. İpucu: `mappet.gui.nodes.event.cancel_tooltip`. |
| İkili | `mappet.gui.nodes.event.binary` | Taban panelden gelir (`GuiEventBaseNodePanel`). |

## Değişen ve eklenen düğümler (Aralık 2026)

Aşağıdaki değişiklikler Aralık 2026 güncellemeleriyle geldi.
