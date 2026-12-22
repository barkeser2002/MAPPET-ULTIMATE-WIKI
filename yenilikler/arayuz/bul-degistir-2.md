# Script editörü: bul / değiştir ve satıra git

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](bul-degistir.md) · [sonraki](bul-degistir-3.md)

## Arayüz nasıl çalışır

Çubuk editörün sağ üst köşesine, `x = editör genişliği - 252`, `y = 6`, `240 x 66` boyutunda yerleşir. Metin kutusuyla aynı kaba, ondan sonra eklenir; bu yüzden metnin üstünde çizilir (`GuiScriptPanel`: `this.editor.add(this.code, this.search)`).

**Arama modu** (66 px yükseklik):

- Üst satır: bul kutusu (168 px), yukarı ok (önceki), aşağı ok (sonraki), kapat (X, sağ üst).
- Alt satır: "Şununla değiştir" kutusu, **Değiştir** düğmesi, **Tümü** düğmesi.
- En alt sağ: **Aa** düğmesi (büyük/küçük harf duyarlılığı).
- Durum metni sol altta. Kutular boşken ipucu yazısı gösterilir ("Bul", "Şununla değiştir").

**Satıra git modu** (28 px yükseklik):

- Tek kutu (80 px) ve yanında durum metni: `1 - N` (N = satır sayısı) ya da hata.

Kutulardaki tooltip'ler lang dosyasından gelir: "Önceki eşleşme", "Sonraki eşleşme", "Kapat (Esc)", "Tüm eşleşmeleri değiştir", "Büyük/küçük harfe duyarlı".

**Durum metinleri** (`tr_TR.lang`):

| Anahtar | Metin |
|---|---|
| `mappet.gui.text_search.status.matches` | `%s / %s` (sıra / toplam) |
| `mappet.gui.text_search.status.none` | Eşleşme yok |
| `mappet.gui.text_search.status.replaced` | `%s yer değiştirildi` |
| `mappet.gui.text_search.status.line_range` | `1 - %s` |
| `mappet.gui.text_search.status.line_invalid` | Geçersiz satır numarası |

**Eşleşme davranışı** (`TextSearch.java`):
