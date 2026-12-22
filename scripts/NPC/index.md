# NPC.js

[← Master](../../wiki.md) · Ham kod: [NPC.js](../../raw/SUNUCU-SKR%C4%B0PTLER/NPC.js)

Mappet NPC'lerinden kurulan bir birliği sohbetten yönetir. Askerler takip eder, saldırır, sıraya girer, bir oyuncuya gidip diyalog açar ya da komutanın çevresinde 3 blokluk çember kurup [kalkanı](../kalkan/index.md) çalıştırır.

**Çalıştırma:** `main`'i sohbet tetikleyicisine bağla. Listedeki komutanlar `ai` (çağır), `takip`, `bekle`, `dur`, `gel`, `koru`, `saldır`, `getir <oyuncu>`, `iyileş`, `git` (sil) yazar.

**Ayarlar:**

- `COMMANDERS`: komutan listesi
- `SOLDIER_NAME` = `NANO`: komut alan NPC'lerin adı
- `SOLDIER_COUNT` = 3: çağırma turu

**Dikkat:**

- Her turda bir `NANO`, bir `NANOS` çağrılır: mesaj 3 asker der, 6 NPC gelir.
- `NANO`, `NANOS` NPC'leri ve `nano` diyaloğu hazır olmalı. `menu` arşivde olmayan `eclipse.js`'i çağırır.

Mappet API: `get`, `set`, `getEntity`, `playSound`, `getBlock`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [getMem()](getMem.md)
- [isOmni()](isOmni.md)
- [isCommander()](isCommander.md)
- [main()](main.md)
- [disableKoruIfActive()](disableKoruIfActive.md)
- [processCommand()](processCommand.md) (7 parça)
- [startsWith()](startsWith.md)
- [getSoldiers()](getSoldiers.md)
- [spawnSoldiers()](spawnSoldiers.md)
- [lineUpSoldiers()](lineUpSoldiers.md) (2 parça)
- [findValidPosition()](findValidPosition.md)
- [findGroundY()](findGroundY.md)
- [startLoop()](startLoop.md)
- [loop()](loop.md)
- [handleKoru()](handleKoru.md) (2 parça)
- [handleBring()](handleBring.md)
