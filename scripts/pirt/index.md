# pirt.js

[← Master](../../wiki.md) · Ham kod: [pirt.js](../../raw/SUNUCU-SKR%C4%B0PTLER/pirt.js)

0,8 saniyelik siyah sarmaldan sonra saniyede 200 blok giden mermi atar. Çarptığı yerde 15 blok yarıçaplı krater açar, 450 hasar verir ve oyuncunun morph'unu taşıyan 3 aktörü parçalar. Bloklar 6 saniye sonra alttan üste geri gelir (en çok 5 saniye sürer).

**Çalıştırma:** Bakılan yöne ateşler: `/mp script exec @p pirt`.

**Ayarlar:**

- `CRATER_RADIUS` = 15: krater yarıçapı
- `DAMAGE_AMOUNT` = 450: hasar
- `RESTORE_START_TICK` = 120: onarım gecikmesi
- `SHATTER_ACTOR_COUNT` = 3: aktör sayısı (Blockbuster ister)

**Dikkat:**

- Kayıt bellektedir: onarımdan önce sunucu kapanırsa krater kalır.
- Yalnız blok kimliği ve meta saklanır; sandık içeriği geri gelmez.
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
