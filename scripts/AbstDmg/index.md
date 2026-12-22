# AbstDmg.js

[← Master](../../wiki.md) · Ham kod: [AbstDmg.js](../../raw/SUNUCU-SKR%C4%B0PTLER/AbstDmg.js)

Bakılan oyuncunun canını yarıya indirir (menzil 32 blok). Canı doğrudan yazdığı için zırh etkilemez ve tek başına öldürmez.

**Çalıştırma:** Bir oyuncuya nişan alıp çalıştır: `/mp script exec @p AbstDmg`.

**Ayarlar:**

- `rayTrace(32)`: menzil (blok)
- `h/2`: kalan can oranı

**Dikkat:**

- Bekleme süresi yok; art arda çalıştırılırsa can her seferinde yeniden yarıya iner.

## Parçalar
- [main()](main.md)
