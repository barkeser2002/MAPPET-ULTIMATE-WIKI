# Script editörü: bul / değiştir ve satıra git

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](bul-degistir-5.md)

## Sınırlar ve dikkat edilecekler

- Arama düz metindir; regex, büyük/küçük harf dışında joker karakter yoktur.
- Eşleşmeler tek satırdır; satır sonu aranamaz (bul kutusundaki seçim `\n` içeriyorsa otomatik doldurulmaz).
- Bul kutusu en fazla 1000 karakter alır, değiştir kutusu da 1000.
- Her `Enter`/`F3` ve her karakter değişiminde bütün eşleşmeler yeniden taranır (`TextSearch.all`). Çok büyük script'lerde her tuşta tarama yapılır.
- Değiştirme metni büyük/küçük harf veya regex olarak yorumlanmaz; `$` gibi karakterler olduğu gibi yazılır.

- "Tümü" sonrası eşleşme seçimi kalmaz; imleç eski satır/sütunda kalır.
- `Shift + Enter` yalnızca bul kutusunda önceki eşleşmeye gider. Değiştir kutusunda Shift'in özel bir anlamı yoktur.
