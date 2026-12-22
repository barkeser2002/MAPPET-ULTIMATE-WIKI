# Script editörü: bul / değiştir ve satıra git

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](bul-degistir-3.md) · [sonraki](bul-degistir-5.md)

- Esc veya kapat düğmesi çubuğu gizler. Odak editöre döner.
- Script paneli başka bir script'e geçtiğinde, bir script seçilmediğinde ya da üretim/REPL ekranı gösterildiğinde çubuk kapatılır (`GuiScriptPanel.java` 475 ve 539. satırlar; `close(false)` ile, yani odak editöre dönmeden).

**Editör tarafında eklenenler** (`GuiMultiTextElement.java`, "Search API" bölümü):

| Metot | İşi |
|---|---|
| `List<String> getLineStrings()` | Bütün satırları düz `String` listesi olarak verir. |
| `void select(int line, int from, int to)` | Satırın bir parçasını seçer (`from` = seçim başı, `to` = imleç) ve görünür alana kaydırır. Satır/sütun sınır dışıysa bir şey yapmaz. |
| `void jumpTo(int line, int offset)` | Seçimi kaldırır, imleci verilen yere koyar (sınır dışı değerler sınıra çekilir) ve kaydırır. |
| `void replaceText(String text)` | Tüm metni tek geri alınabilir işlemle değiştirir. |
| `void notifyChange()` | Klavye dışı bir değişikliği bir sonraki çizimde değişiklik callback'ine bildirir. |

## Satıra git ayrıntısı (`LineJump.java`)

- Girdi **1 tabanlıdır**: `12` (12. satır), `12:5` ya da `12,5` ya da `12 5` (12. satır, 5. sütun). Ayraç olarak `:`, `,` veya boşluk kabul edilir.
- Sonuç 0 tabanlıdır (`Cursor` ile aynı).
- Sütun verilmezse 1 kabul edilir.
- Yazılan satır numarası metnin satır sayısından büyükse **son satıra** gider. Hata sayılmaz.
- `+3`, `-3`, boş metin, harf ve ikiden fazla parça (`1:2:3`) geçersizdir. Kutu kırmızıya döner ve `Geçersiz satır numarası` yazılır.
- Kutu en fazla 12 karakter alır.

## Script API

Bu konu bir script metodu içermez. Bulma/değiştirme yalnızca editörde, elle kullanılır.
