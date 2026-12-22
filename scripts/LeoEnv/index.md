# LeoEnv.js

[← Master](../../wiki.md) · Ham kod: [LeoEnv.js](../../raw/SUNUCU-SKR%C4%B0PTLER/LeoEnv.js)

Kendi envanterindeki bir eşyayı çoğaltan menü. 36 gözden birini seçip Kopyala'ya basınca aynı eşya, aynı sayı ve veriyle ilk boş göze konur.

**Çalıştırma:** `/mp script exec @p LeoEnv`. Bir eşyaya tıkla, sonra Kopyala'ya bas.

**Dikkat:**

- Yetki denetimi ve sınır yok; menüyü açabilen herkes istediği eşyayı çoğaltır.
- Boş göz yoksa `Envanter dolu!` yazar. Zırh ve ikinci el gösterilmez.

Mappet API: `createUI`, `getUIContext`, `createItemNBT`

## Parçalar
- [envanterCiz()](envanterCiz.md)
- [main()](main.md)
- [handler()](handler.md) (2 parça)
