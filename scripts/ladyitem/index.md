# ladyitem.js

[← Master](../../wiki.md) · Ham kod: [ladyitem.js](../../raw/SUNUCU-SKR%C4%B0PTLER/ladyitem.js)

Bakılan oyuncunun 36 gözlü envanterini pencerede gösterir (menzil 64 blok). Seçilen yığın Al düğmesiyle hedeften silinir ve sana verilir.

**Çalıştırma:** Bir oyuncuya nişan alıp çalıştır: `/mp script exec @p ladyitem`. Eşyaya tıkla, sonra Al'a bas.

**Ayarlar:**

- `rayTrace(64)`: menzil (blok)

**Dikkat:**

- Yetki denetimi yok; hedefe haber verilmez.
- Al'a basıldığında o gözde ne varsa o alınır; seçimden sonra eşya değişmiş olabilir.
- Zırh ve ikinci el gösterilmez.

Mappet API: `createUI`, `getUIContext`, `createItemNBT`, `createItem`

## Parçalar
- [main()](main.md) (2 parça)
- [handler()](handler.md) (3 parça)
