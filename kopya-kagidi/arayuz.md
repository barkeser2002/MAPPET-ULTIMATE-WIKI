# Kopya kâğıdı: Arayüz

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](arayuz-2.md)

Anlatımı: [arayüz rehberi](../rehberler/arayuz/index.md). Kurucu `mappet.createUI(c, "handler")`, açan `p.openUI(ui, true)`.

## Bileşenler

`data`, handler'daki `ctx.getData()` değeridir. Bileşenin değer yazması için `.id("ad")` verilmiş olmalıdır.

| Kurucu | Handler'da okunuşu |
| --- | --- |
| `ui.button("Yazı")` | Değer yazmaz. Basılınca `ctx.getLast()` id'sini verir. |
| `ui.icon("ad")` | Simge buton; buton gibi davranır. |
| `ui.label("Yazı")`, `ui.text("Yazı")` | Değer yazmaz. Tek satır yazı, satır kaydıran yazı. |
| `ui.textbox("ilk", 32)` | `data.getString(id)` |
| `ui.textarea("ilk")` | `data.getString(id)`, çok satırlı |
| `ui.toggle("Yazı", true)` | `data.getBoolean(id)` |
| `ui.trackpad(5)` | `data.getDouble(id)`; `.integer()` verildiyse `data.getInt(id)` |
| `ui.stringList(liste, 0)` | `data.getString(id)` seçilen yazı, `data.getInt(id + ".index")` sırası |
| `ui.item(esya)` | `data.getCompound(id)`: yuvadaki eşyanın NBT'si |
| `ui.morph(morph, true)` | `data.getCompound(id)`: morph NBT'si |
| `ui.click()` | Tıklama alanı, bkz. [tıklama alanı](../rehberler/grafik/tiklama-alani.md) |
| `ui.graphics()` | Değer yazmaz. Dikdörtgen, renk geçişi, resim, yazı çizer. |

İstemci yalnızca son gönderimden beri değişen değerleri yollar; sunucu bunları eldeki veriyle birleştirir. Bu yüzden `openUI` ikinci argümanı `true` verilir: ilk değerler baştan veride bulunur.
