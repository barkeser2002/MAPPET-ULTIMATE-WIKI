# Script editörü: bul / değiştir ve satıra git

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](bul-degistir-4.md) · [sonraki](bul-degistir-6.md)

## Ayarlar ve komutlar

| Tuş | Kategori (tuş ayarı) | Anahtar | Koşul |
|---|---|---|---|
| Ctrl + F | Metin editörü | `mappet.gui.text_search.keys.find` ("Bul ve değiştir") | Editör odakta |
| Ctrl + G | Metin editörü | `mappet.gui.text_search.keys.line` ("Satıra git") | Editör odakta |
| F3 | Metin editörü | `mappet.gui.text_search.keys.next` ("Sonraki eşleşme") | Arama modu görünür |
| Shift + F3 | Metin editörü | `mappet.gui.text_search.keys.previous` ("Önceki eşleşme") | Arama modu görünür |

Kategori adı `mappet.gui.text_search.keys.category` = "Metin editörü". Tuşlar `KeybindManager` ile kaydedilir (`ignoreFocus()`), yani editörde yazı yazılırken de çalışır. Başka bir metin kutusu odaktayken Ctrl + F ve Ctrl + G çubuğu açmaz.

## Arayüz nasıl çalışır

Yukarıdaki "Arayüz nasıl çalışır" bölümüne bakın. Özet:

- Çubuk, editörün çocuğu değil kardeşidir. Editör metni kendi çocuklarının üstüne çizer; bu yüzden çubuk, editörün bulunduğu kaba editörden sonra eklenir.
- Çubuğa tıklamak alttaki metne geçmez (`mouseClicked`).
- Bul kutusunda yazmak her karakterde arama yapar; imleç seçili eşleşmenin üzerindeyse o eşleşme korunur.
