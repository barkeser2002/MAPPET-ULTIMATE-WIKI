# MercanRey1.js

[← Master](../../wiki.md) · Ham kod: [MercanRey1.js](../../raw/SUNUCU-SKR%C4%B0PTLER/MercanRey1.js)

"Perspectiva de Probabilidad": yaklaşık 5 saniye boyunca 44 blok çevredeki bütün canlıları okur. Ad, taşınan eşya, birlik, can ve harekete bakıp sınıf, olası hamle ve risk yüzdesi yazar. Çalıştıran hız ve gece görüşü alır.

**Çalıştırma:** `/mp script exec @p MercanRey1`; özet eylem çubuğunda, en riskli 6 canlının dökümü sonda sohbette. `stop` keser.

**Ayarlar:**

- `RANGE` = 44: menzil (blok)
- `DURATION` = 80: süre (tick)
- `INTERVAL` = 5: okuma aralığı (tick)
- `ARCHETYPES`: sınıf adları, etiketler, hazır cümleler

**Dikkat:**

- Yüzdeler ölçüm değil, koddaki sabit puanların toplamıdır.
- Kelimeler metnin içinde parça olarak aranır; ilgisiz bir ad ya da eşya da eşleşebilir.
- Kayıt tektir: ikinci kişi başlatınca ilk okuma durur.

Mappet API: `getPotion`, `set`, `get`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (6 parça)
- [requirePlayer()](requirePlayer.md)
- [lower()](lower.md)
- [hasAny()](hasAny.md)
- [pushUnique()](pushUnique.md)
- [distanceSq()](distanceSq.md)
- [clamp()](clamp.md)
- [applyPotion()](applyPotion.md)
- [listSize()](listSize.md)
- [listGet()](listGet.md)
- [stackText()](stackText.md)
- [entityText()](entityText.md)
- [getGameMode()](getGameMode.md)
- [isFlying()](isFlying.md)
- [detectArchetype()](detectArchetype.md)
- [addItemTags()](addItemTags.md)
- [hasTag()](hasTag.md)
- [movementScore()](movementScore.md)
- [readProfile()](readProfile.md) (2 parça)
- [directionName()](directionName.md)
- [scan()](scan.md) (2 parça)
- [sendReport()](sendReport.md)
- [saveState()](saveState.md)
- [loop()](loop.md)
- [main()](main.md)
- [stop()](stop.md)
