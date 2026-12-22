# NullObey.js

[← Master](../../wiki.md) · Ham kod: [NullObey.js](../../raw/SUNUCU-SKR%C4%B0PTLER/NullObey.js)

Bakılan oyuncuyu yerine kilitler, sana çevirir ve başını 35 derece aşağı eğdirir (menzil 32 blok). [DeicideLook](../DeicideLook/index.md) scriptinin baş eğdiren sürümüdür.

**Çalıştırma:** Bir oyuncuya nişan alıp çalıştır: `/mp script exec @p NullObey`. Kilidi [DeicideUnLook](../DeicideUnLook/index.md) açar.

**Ayarlar:**

- `rayTrace(32)`: menzil (blok)
- `look.pitch + 35`: baş eğme açısı

**Dikkat:**

- `lockRotation` çağrısında baş yönü hedefin yönü yerine 0 veriliyor; baş ve gövde sabit bir yöne dönük görünebilir.

## Parçalar
- [calculateLookRotation()](calculateLookRotation.md)
- [main()](main.md)
