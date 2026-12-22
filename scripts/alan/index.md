# alan.js

[← Master](../../wiki.md) · Ham kod: [alan.js](../../raw/SUNUCU-SKR%C4%B0PTLER/alan.js)

Oyuncunun durduğu yerde siyah ve mor parçacıklı dönen bir çember açar. Çember 2,5 saniyede 25 blok yarıçapa büyür, sonra patlar ve içindeki bütün canlılara 2.000.000 hasar verir; çalıştıran etkilenmez. Blok bozmaz.

**Çalıştırma:** Merkez olacak oyuncu üzerinde: `/mp script exec @p alan`.

**Ayarlar:**

- `MAX_RADIUS` = 25: çember yarıçapı
- `DAMAGE_RADIUS` = 25: hasar yarıçapı
- `DAMAGE_AMOUNT` = 2000000: hasar
- `CHARGE_TICKS` = 25: büyüme süresi (adım)

**Dikkat:**

- Hasar canlı ayırmaz: evcil hayvan ve NPC de ölebilir.
- Bekleme süresi ve yetki denetimi yok.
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
