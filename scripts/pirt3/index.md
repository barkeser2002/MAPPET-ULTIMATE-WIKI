# pirt3.js

[← Master](../../wiki.md) · Ham kod: [pirt3.js](../../raw/SUNUCU-SKR%C4%B0PTLER/pirt3.js)

[pirt.js](../pirt/index.md) büyüsünün başka bir sürümü: hasar 120, aktör parçalanması yok, vurulan oyuncular yatan bir Blockbuster modeline dönüşür. 15 blokluk krater 5 saniye sonra alttan üste geri gelir.

**Çalıştırma:** Bakılan yöne ateşler: `/mp script exec @p pirt3`.

**Ayarlar:**

- `DAMAGE_AMOUNT` = 120: hasar
- `CRATER_RADIUS` = 15: krater yarıçapı
- `RESTORE_START_TICK` = 100: onarım gecikmesi

**Dikkat:**

- Yatan morph'u kaldıran kod yok.
- Bloklar sunucu verisinde durur ama onarım zamanlayıcısı bellektedir; sunucu kapanırsa krater kalır.
- `villagerHappy` 1.12.2'de geçersiz ad (doğrusu `happyVillager`); yeşil parçacık çıkmaz.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `playSound`, `getParticleType`, `spawnParticles`, `vector`, `rayTrace`, `getBlock`, `removeBlock`, `spawnEntity`, `getEntities`, `createMorph`, `createBlockState`, `setBlock`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [main()](main.md)
- [spawnSpellParticle()](spawnSpellParticle.md)
- [runOrbit()](runOrbit.md) (2 parça)
- [fireProjectile()](fireProjectile.md)
- [runProjectile()](runProjectile.md) (6 parça)
- [runShockwave()](runShockwave.md)
- [runExplosionParticles()](runExplosionParticles.md) (2 parça)
- [restoreLayerStep()](restoreLayerStep.md) (3 parça)
