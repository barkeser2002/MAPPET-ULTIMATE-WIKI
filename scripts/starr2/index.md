# starr2.js

[← Master](../../wiki.md) · Ham kod: [starr2.js](../../raw/SUNUCU-SKR%C4%B0PTLER/starr2.js)

25 blok içindeki meşale ve ışık bloklarını siler, 1,25 saniye sarmal parçacıkla şarj olur, 45 blokluk ışın atar. Işının bittiği yerde 12 blok yarıçaplı patlama olur: 15 blok içindeki canlılara 100 hasar ve itme. Bloklar 4,5 saniye sonra kat kat geri gelir.

**Çalıştırma:** Hedefe bakıp çalıştır: `/mp script exec @p starr2`.

**Ayarlar:**

- `cfg`: `absorbRadius` 25, `expRadius` 12, `damage` 100, `launchForce` 2.6, `chargeTicks` 25
- `maxDist` = 45: ışın menzili

**Dikkat:**

- Emilen ışık blokları ve sandık içerikleri geri gelmez.
- `effect give` 1.13 söz dizimidir; 1.12.2'de körlük verilmez.
- `firework` ve `flash` parçacıkları 1.12.2'de yok, çizilmez.

Mappet API: `getParticleType`, `createBlockState`, `getBlock`, `setBlock`, `playSound`

## Parçalar
- [main()](main.md) (7 parça)
