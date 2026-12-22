# Lal2.js

[← Master](../../wiki.md) · Ham kod: [Lal2.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Lal2.js)

[Grim2](../Grim2/index.md) ile aynı blok dalgası. Farkı komut adı (`Kapla`), yetkili oyuncu ve kayıt anahtarları; ayrıca komutun başına `!` konabilir. Seçilen bloğu yaklaşık 20 saniyede 40 blok yarıçapa yayar; 3 dakikadan biraz fazla bekler, 20 saniyede geri alır.

**Çalıştırma:** Sohbet tetikleyicisine bağla: `Kapla` menü, `Kapla stone 1` yayar, `Kapla geri` erken toplar, `Kapla reset` durdurur. Elle: `/mp script exec @p Lal2`.

**Ayarlar:**

- `OWNER`: kullanabilen tek oyuncu
- `RADIUS` = 40: yarıçap (blok)
- `HOLD_TICKS` = 3600: bekleme (tick)

**Dikkat:**

- `reset` blokları geri koymaz, `geri` kullan.
- Kayıt bellektedir: sunucu kapanırsa bloklar öyle kalır.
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
- [isKaplaCommand()](isKaplaCommand.md)
- [removeCommand()](removeCommand.md)
- [getPlayer()](getPlayer.md)
- [trim()](trim.md)
- [lower()](lower.md)
