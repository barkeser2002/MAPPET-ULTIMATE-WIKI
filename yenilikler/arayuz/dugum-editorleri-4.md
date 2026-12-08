# Düğüm (node) editörleri: olay, fonksiyon ve diyalog

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](dugum-editorleri-3.md) · [sonraki](dugum-editorleri-5.md)

## Fonksiyon düğümü paneli (`GuiFunctionNodePanel`)

Fonksiyon düğümü (`FunctionNode`) başka bir fonksiyonu çağırır. Panel şu alanları içerir:

| Alan | Anahtar | Açıklama |
|---|---|---|
| Fonksiyon seçici | `mappet.gui.overlays.function` ("Bir fonksiyon seç...") | Düğmeye tıklanınca fonksiyon seçici açılır (`GuiMappetUtils.openPicker(ContentType.FUNCTION, ...)`). Etiket boşken `mappet.gui.functions.select` ("Fonksiyon seçin") yazar; doluyken fonksiyon kimliğini gösterir. |
| Özel veri | `mappet.gui.nodes.event.data` | Tam pencere metin alanı. İpucu: `mappet.gui.nodes.event.data_tooltip`. |
| Çıktı anahtarı | `mappet.gui.functions.output_key` | Sonucun yazılacağı yerel değişken adı. |
| İptal | `mappet.gui.nodes.event.cancel` | Düğümün `cancel` alanı. İpucu: `mappet.gui.nodes.event.cancel_tooltip`. |
| Binary | `mappet.gui.nodes.event.binary` | Taban panelden gelir (`GuiEventBaseNodePanel`). |

## Değişen ve eklenen düğümler (Aralık 2026)

Taban commit `a51d2bb`, son durum `HEAD`.

| Düğüm (`api/events/nodes`) | Değişiklik | Kullanıcı için etkisi |
|---|---|---|
| `EntityNode` | `toLowerCase(Locale.ROOT)` | Düğüm başlığı ve günlük metni dil ayarından bağımsız. |
| `ListNode` | `toLowerCase(Locale.ROOT)`; panel alan adları `mappet.gui.nodes.logic.*` anahtarlarına taşındı (önceden düz metin "Value", "Extra" vb.) | Liste işlemi adları ve alan etiketleri çevrilebilir. |
| `MathNode` | `toLowerCase(Locale.ROOT)` | Aynı. |
| `NbtNode` | `toLowerCase(Locale.ROOT)` | Aynı. |
