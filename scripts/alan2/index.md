# alan2.js

[← Master](../../wiki.md) · Ham kod: [alan2.js](../../raw/SUNUCU-SKR%C4%B0PTLER/alan2.js)

[alan.js](../alan/index.md) ile tek farkı `DAMAGE_AMOUNT` değerinin 0 olması. 25 blokluk dönen çember, patlama parçacıkları ve sesler aynıdır, can düşürmez. Blok bozmaz; yalnız gösteri için uygundur.

**Çalıştırma:** Merkez olacak oyuncu üzerinde: `/mp script exec @p alan2`.

**Ayarlar:**

- `DAMAGE_AMOUNT` = 0: hasar (yanındaki yorum hâlâ 2 milyon der)
- `MAX_RADIUS` = 25: çember yarıçapı
- `CHARGE_TICKS` = 25: büyüme süresi (adım)

**Dikkat:**

- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `playSound`, `getParticleType`, `spawnParticles`, `spawnEntity`, `getEntities`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [main()](main.md)
- [spawnAreaParticle()](spawnAreaParticle.md)
- [runChargeField()](runChargeField.md) (2 parça)
- [detonateArea()](detonateArea.md) (2 parça)
- [runShockwave()](runShockwave.md)
- [runExplosionParticles()](runExplosionParticles.md) (2 parça)
