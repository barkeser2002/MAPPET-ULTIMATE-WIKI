# TelekinesiLal.js

[← Master](../../wiki.md) · Ham kod: [TelekinesiLal.js](../../raw/SUNUCU-SKR%C4%B0PTLER/TelekinesiLal.js)

Bakılan oyuncuyu 5 blok önde havada tutar, sonra bakış yönünde 72 blok fırlatır. Hedefin değdiği bloklar kırılır ve 1 dakika sonra geri gelir.

**Çalıştırma:** 28 blok içindeki oyuncuya bakıp `/mp script exec @p TelekinesiLal`; `click` fırlatır (eşya tıklamasına bağlanabilir). Sohbette: `kisil`, `defol` fırlatır, `kisil birak`, `kisil reset`.

**Ayarlar:**

- `OWNER`: kullanabilen tek oyuncu
- `LOOK_RANGE` = 28, `THROW_DISTANCE` = 72 (blok)
- `RESTORE_TICKS` = 1200: onarım
- `PROTECTED_BLOCKS`: kırılmayanlar

**Dikkat:**

- Tutarken biri çıkarsa hedefin kilidi açılmaz; ikisi de oyundayken `kisil reset` çözer.

Mappet API: `get`, `set`, `createBlockState`, `createCompound`, `getParticleType`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [defaultState()](defaultState.md)
- [loadState()](loadState.md)
- [saveState()](saveState.md)
- [main()](main.md)
- [click()](click.md)
- [use()](use.md)
- [interact()](interact.md)
- [interactAir()](interactAir.md)
- [interactBlock()](interactBlock.md)
- [rightClick()](rightClick.md)
- [leftClick()](leftClick.md)
- [attack()](attack.md)
- [handleCommand()](handleCommand.md)
- [startHold()](startHold.md)
- [kisilLoop()](kisilLoop.md)
- [tickHold()](tickHold.md)
- [throwHeld()](throwHeld.md)
- [tickThrow()](tickThrow.md)
- [releaseOnly()](releaseOnly.md)
- [breakThrowPath()](breakThrowPath.md)
- [breakBodyBlocks()](breakBodyBlocks.md)
- [breakOneBlock()](breakOneBlock.md)
- [restoreDue()](restoreDue.md)
- [holdPoint()](holdPoint.md)
- [beamFx()](beamFx.md)
- [targetAuraFx()](targetAuraFx.md)
- [getLookPlayer()](getLookPlayer.md)
- [getPlayer()](getPlayer.md)
- [getPlayers()](getPlayers.md)
- [findPlayer()](findPlayer.md)
- [findEntityByUuid()](findEntityByUuid.md)

[sonraki → index-2](index-2.md)
