# Grim2.js

[← Master](../../wiki.md) · Ham kod: [Grim2.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Grim2.js)

Çevredeki blokları ayağın altından başlayan bir dalgayla seçilen bloğa çevirir. Dalgayı yaklaşık 20 saniyede 40 blok yarıçapa yayar; 3 dakikadan biraz fazla bekler, 20 saniyede geri alır. Hava blokları atlanır, sandık gibi blokların içeriği saklanır.

**Çalıştırma:** Sohbet tetikleyicisine bağla: `Acil` menü, `Acil stone 1` yayar, `Acil geri` erken toplar, `Acil reset` durdurur. Elle: `/mp script exec @p Grim2`.

**Ayarlar:**

- `OWNER`: kullanabilen tek oyuncu
- `RADIUS` = 40: yarıçap (blok)
- `SPREAD_TICKS` = 200: yayılma (adım)
- `HOLD_TICKS` = 3600: bekleme

**Dikkat:**

- `reset` blokları geri koymaz, `geri` kullan.
- Kayıt bellektedir: sunucu kapanırsa bloklar öyle kalır.
- `acil` ile başlayan her sohbet iletisi, kim yazarsa yazsın iptal edilir.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `set`, `get`, `createUI`, `createBlockState`, `getBlock`, `hasTileEntity`, `getTileEntity`, `playSound`, `setBlock`, `setTileEntity`, `createCompound`, `getParticleType`, `spawnParticles`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [main()](main.md)
- [openMenu()](openMenu.md) (2 parça)
- [handler()](handler.md)
- [startFromText()](startFromText.md)
- [startSpread()](startSpread.md) (3 parça)
- [spreadStep()](spreadStep.md) (2 parça)
- [holdStep()](holdStep.md)
- [restoreStep()](restoreStep.md) (2 parça)
- [beginRestore()](beginRestore.md)
- [pullBackNow()](pullBackNow.md)
- [spawnRingParticles()](spawnRingParticles.md)
- [spawnRestoreParticles()](spawnRestoreParticles.md)
- [parseBlockSpec()](parseBlockSpec.md)
- [isAcilCommand()](isAcilCommand.md)
- [removeCommand()](removeCommand.md)

[sonraki → index-2](index-2.md)
