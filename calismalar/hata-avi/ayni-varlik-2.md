# Hata avı H24: Kendini de vuran alan hasarı

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ayni-varlik.md)

## Ders

- İki varlık aynı mı: `a.isSame(b)`. Kayıtta tutacaksan ya da diziye koyacaksan kimliği kullan: `String(e.getUniqueId())`.
- Kimliği alır almaz `String(...)` ile çevir. Java'dan gelen yazı çoğu zaman aynı davranır, ama çevirmek bu soruyu baştan kapatır.
- Eşyada da aynı: `p.getMainItem() === esya` hiç doğru olmaz. Kimliğini, adını ya da NBT'sini karşılaştır.
- Kendini vuran yeteneklerde ikinci bir belirti daha vardır: yaratıcı kipteyken görünmez. Hayatta kalma kipinde dene.
