# radiation_explosion.js

[← Master](../../wiki.md) · Ham kod: [radiation_explosion.js](../../raw/radiation_explosion.js)

Oyuncunun yerinde kabuk kabuk büyüyen patlama. 30 blok yarıçaptaki her bloğu siler, 50 blokluk yeşil küre çizer. Küredeki canlılara yarım saniye arayla 5 kez 1, sonra 500 hasar verir. Bloklar 90 saniye sonra dıştan içe geri gelir.

**Çalıştırma:** Merkez olacak oyuncu üzerinde: `/mp script exec @p radiation_explosion`. Başlatan hasar almaz.

**Ayarlar:**

- `BLAST_RADIUS` = 30: yıkım yarıçapı
- `RADIATION_RADIUS` = 50: hasar yarıçapı
- `RESTORE_DELAY` = 1800: geri gelme (tick)
- `FINAL_DAMAGE` = 500: son hasar

**Dikkat:**

- Kayıt bellektedir: 90 saniye dolmadan sunucu kapanırsa yıkım kalır.
- Fırlayan enkaz temizlenmez, düştüğü yerde kalabilir.
- Sandık içeriği hem yere düşüp hem geri gelebilir.

Mappet API: `getParticleType`, `createBlockState`, `playSound`, `spawnParticles`, `getEntities`, `getBlock`, `hasTileEntity`, `getTileEntity`, `summonFallingBlock`, `removeBlock`, `setTileEntity`, `createCompound`, `setBlock`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (3 parça)
- [main()](main.md) (2 parça)
- [radiationDamage()](radiationDamage.md)
- [greenBurst()](greenBurst.md)
- [destroyShell()](destroyShell.md)
- [ringParticles()](ringParticles.md)
- [radiationWave()](radiationWave.md)
- [drawSphere()](drawSphere.md)
- [pulseSphere()](pulseSphere.md)
- [restoreShell()](restoreShell.md)
