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

Kategori adı `mappet.gui.text_search.keys.category` = "Metin editörü". Tuşlar `KeybindManager` ile kaydedilir (`ignoreFocus()`), yani başka kutular odaktayken de çalışır.

## Arayüz nasıl çalışır

Yukarıdaki "Arayüz nasıl çalışır" bölümüne bakın. Özet:

- Çubuk, editörün üst üste bindirilmiş çocuğudur. Editör metni kendi çocuklarının altına çizer, bu yüzden çubuk ekleme sırası önemlidir (editörden sonra eklenmelidir).
- Çubuğa tıklamak alttaki metne geçmez (`mouseClicked`).
- Bul kutusunda yazmak her karakterde arama yapar; imleç seçili eşleşmenin üzerindeyse o eşleşme korunur.

## Sınırlar ve dikkat edilecekler

- Arama düz metindir; regex, büyük/küçük harf dışında joker karakter yoktur.
- Eşleşmeler tek satırdır; satır sonu aranamaz (bul kutusundaki seçim `\n` içeriyorsa otomatik doldurulmaz).
- Bul kutusu en fazla 1000 karakter alır, değiştir kutusu da 1000.
- Her `Enter`/`F3` ve her karakter değişiminde bütün eşleşmeler yeniden taranır (`TextSearch.all`). Çok büyük script'lerde her tuşta tarama yapılır.
- Değiştirme metni büyük/küçük harf veya regex olarak yorumlanmaz; `$` gibi karakterler olduğu gibi yazılır.
