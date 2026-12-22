# Yeni sürüm: Üretim masası kategorileri

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Tariflere kategori verilebilir. En az bir tarifin kategorisi varsa üretim masasında üstte sekmeler görünür: Tümü, kendi kategorilerin ve Diğer. Kategori boş bırakılan tarifler Diğer altında kalır; böyle tarif yoksa Diğer sekmesi de çıkmaz. Hiçbir tarifte kategori yoksa sekme görünmez. Üretim paketinin formatı değişmedi; eski tarifler olduğu gibi çalışır (kategori, kayıtta yalnızca doluysa `Category` anahtarıyla yazılır).

```text
[Tümü] [Silah] [Blok] [Yiyecek] [Diğer]
+------------------------------------------+
| Kılıç | Demir + Çubuk                    |
| Ekmek | Buğday x3                        |
| Sopa  | Çubuk x2  (kategorisiz, Diğer)   |
+------------------------------------------+
Tarif editöründe Kategori alanına yaz: Silah, Blok, Yiyecek...
```

Maket: kategori sekmeleri ve tarif listesi.

## Deneme adımları

1. Bir tarifi düzenle ve Kategori alanına `Silah` yaz.
2. Üretim masasını aç. Silah sekmesine geç, tarifin orada göründüğünü kontrol et.
3. Kategorisi olmayan bir tarifin Diğer sekmesinde kaldığını gör.

Script API'de kategori henüz yok; kategori yalnızca tarif editöründen verilir.
