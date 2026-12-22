# UnPowerTraining.js

[← Master](../../wiki.md) · Ham kod: [UnPowerTraining.js](../../raw/SUNUCU-SKR%C4%B0PTLER/UnPowerTraining.js)

Oyuncunun güç çalışması state'lerini başlangıca alır: `power` 0, `power_max` 10, `kutu_aktif` 0, `kutu_x` ve `kutu_y` -1, `kutu_sure` 0.

**Çalıştırma:** Sıfırlanacak oyuncuyu hedef ver: `/mp script exec <oyuncu> UnPowerTraining`.

**Dikkat:**

- Bu state'leri kullanan script arşivde yok; [Power](../Power/index.md) `cps_` ile başlayan başka state'ler kullanır.

Mappet API: `getStates`

## Parçalar
- [main()](main.md)
