# Jade.js

[← Master](../../wiki.md) · Ham kod: [Jade.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Jade.js)

[pirt.js](../pirt/index.md) ile aynı büyü, hasarı 450 yerine 600. 0,8 saniyelik siyah sarmaldan sonra saniyede 200 blok giden mermi çarptığı yerde 15 blok yarıçaplı krater açar. Bloklar 6 saniye sonra alttan üste geri gelir (en çok 5 saniye sürer).

**Çalıştırma:** Bakılan yöne ateşler: `/mp script exec @p Jade`.

**Ayarlar:**

- `CRATER_RADIUS` = 15: krater yarıçapı
- `DAMAGE_AMOUNT` = 600: hasar
- `RESTORE_START_TICK` = 120: onarım gecikmesi
- `PROJECTILE_MAX_TICKS` = 45: menzil (adım başına 20 blok)

**Dikkat:**

- `PARTOKE_EXPLODE_1` yazım hatası sonraki satırda düzeltildiği için etkisizdir.
- Kayıt bellektedir: onarımdan önce sunucu kapanırsa krater kalır. Sandık içeriği geri gelmez.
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
- [restoreLayerStep()](restoreLayerStep.md) (2 parça)
