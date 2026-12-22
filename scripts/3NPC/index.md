# 3NPC.js

[← Master](../../wiki.md) · Ham kod: [3NPC.js](../../raw/SUNUCU-SKR%C4%B0PTLER/3NPC.js)

[NPC.js](../NPC/index.md)'in kopyası. Askerin adı `Entity`, çağrılan NPC'nin kimliği `3N`, çağırma sözü `ai` yerine `Asker`. Takip, saldırı, bekleme, iyileştirme ve sıraya girme aynıdır.

**Çalıştırma:** `main`'i sohbet tetikleyicisine bağla. Listedeki komutanlar `Asker`, `takip`, `bekle`, `dur`, `gel`, `saldır`, `iyileş`, `git` yazar.

**Ayarlar:**

- `COMMANDERS`: komutan listesi
- `SOLDIER_COUNT` = 3: tur sayısı, her turda üç NPC gelir (toplam 9)

**Dikkat:**

- `koru` ve `menu` bozuk: komut sözü ile çağrılan script adlarına rastgele harfler karışmış. `getir` askeri yollar ama açtığı diyaloğun kimliği de bozuk.
- NPC.js ile aynı `nano_` bellek anahtarlarını kullanır; ikisi birlikte çalışırsa karışır.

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
