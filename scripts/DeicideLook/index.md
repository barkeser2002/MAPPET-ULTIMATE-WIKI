# DeicideLook.js

[← Master](../../wiki.md) · Ham kod: [DeicideLook.js](../../raw/SUNUCU-SKR%C4%B0PTLER/DeicideLook.js)

Bakılan oyuncuyu sana çevirir, bakışını ve konumunu birlikte kilitler (menzil 32 blok). Hedef ne yürüyebilir ne başını çevirebilir.

**Çalıştırma:** Bir oyuncuya nişan alıp çalıştır: `/mp script exec @p DeicideLook`. Kilidi [DeicideUnLook](../DeicideUnLook/index.md) açar.

**Ayarlar:**

- `rayTrace(32)`: menzil (blok)

**Dikkat:**

- Süre yok; açma scripti çalışana kadar kilit sürer.
- Yön bir kez hesaplanır, hedef seni izlemez.

## Parçalar
- [calculateLookRotation()](calculateLookRotation.md)
- [main()](main.md)
