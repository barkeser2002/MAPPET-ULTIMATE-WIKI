# pirt2.js

[← Master](../../wiki.md) · Ham kod: [pirt2.js](../../raw/SUNUCU-SKR%C4%B0PTLER/pirt2.js)

[pirt.js](../pirt/index.md) büyüsünün kalıcı sürümü: onarım ve morph parçalanması çıkarılmış. Mermi çarptığı yerde 15 blok yarıçaplı krater açar ve 450 hasar verir. Bloklar geri gelmez.

**Çalıştırma:** Bakılan yöne ateşler: `/mp script exec @p pirt2`.

**Ayarlar:**

- `CRATER_RADIUS` = 15: krater yarıçapı
- `DAMAGE_RADIUS` = 15: hasar yarıçapı
- `DAMAGE_AMOUNT` = 450: hasar
- `PROJECTILE_MAX_TICKS` = 45: menzil (adım başına 20 blok)

**Dikkat:**

- Yıkım kalıcıdır ve bedrock dahil her bloğu siler; geri alma yolu yok.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `playSound`, `getParticleType`, `spawnParticles`, `vector`, `rayTrace`, `getBlock`, `removeBlock`, `spawnEntity`, `getEntities`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [main()](main.md)
- [spawnSpellParticle()](spawnSpellParticle.md)
- [runOrbit()](runOrbit.md) (2 parça)
- [fireProjectile()](fireProjectile.md)
- [runProjectile()](runProjectile.md) (4 parça)
- [runShockwave()](runShockwave.md)
- [runExplosionParticles()](runExplosionParticles.md) (2 parça)
