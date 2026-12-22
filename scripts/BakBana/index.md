# BakBana.js

[← Master](../../wiki.md) · Ham kod: [BakBana.js](../../raw/SUNUCU-SKR%C4%B0PTLER/BakBana.js)

Bakılan oyuncunun başını sana çevirir ve bakışını kilitler (menzil 64 blok). Hedef yürüyebilir ama başka yöne bakamaz.

**Çalıştırma:** Bir oyuncuya nişan alıp çalıştır: `/mp script exec @p BakBana`.

**Ayarlar:**

- `rayTrace(64)`: menzil (blok)

**Dikkat:**

- Kilidi kendisi açmaz. Açmak için [DeicideUnLook](../DeicideUnLook/index.md) ya da [DeicideUnlookS](../DeicideUnlookS/index.md) gerekir.
- Yön bir kez hesaplanır; sen yer değiştirirsen hedef eski yöne bakmayı sürdürür.

## Parçalar
- [main()](main.md)
