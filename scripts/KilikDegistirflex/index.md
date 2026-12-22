# KilikDegistirflex.js

[← Master](../../wiki.md) · Ham kod: [KilikDegistirflex.js](../../raw/SUNUCU-SKR%C4%B0PTLER/KilikDegistirflex.js)

Kılık menüsü. Listeden seçilen çevrimiçi oyuncunun morph'unu sana kopyalar ya da yazılan resim adresini morph'unun skini yapar. Morph'un yoksa `blockbuster.fred_3d` kullanılır; sağda önizleme durur.

**Çalıştırma:** `/mp script exec @p KilikDegistirflex`. Bir oyuncuyu koruyan yeni sürümü: [kilikdegistirme](../../root-scripts/kilikdegistirme/index.md).

**Dikkat:**

- Seçim ve adres `mappet.set` ile sunucu genelinde tutulur; menüyü iki kişi aynı anda kullanırsa seçimler karışır.
- Yetki denetimi yok.

Mappet API: `createUI`, `set`, `createMorph`, `toNBT`, `get`

## Parçalar
- [main()](main.md)
- [handler()](handler.md) (2 parça)
