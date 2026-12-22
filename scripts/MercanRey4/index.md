# MercanRey4.js

[← Master](../../wiki.md) · Ham kod: [MercanRey4.js](../../raw/SUNUCU-SKR%C4%B0PTLER/MercanRey4.js)

"Cha.": hedefi yaklaşık 12 saniye izler, sıradaki hamle tahminini eylem çubuğuna, önerilen karşılığı 2 saniyede bir sohbete yazar. Çalıştıran hız, direnç ve gece görüşü alır; hedef parlar.

**Çalıştırma:** Önce hedefi [MercanRey2](../MercanRey2/index.md) ile oku, sonra ona bakıp `/mp script exec @p MercanRey4`. `stop` keser.

**Ayarlar:**

- `RANGE` = 36: bakış menzili (blok)
- `DURATION` = 200: süre (tick)
- `main` içindeki 45: gereken en az bilgi; tek okuma 50 verir

**Dikkat:**

- Yazılan %100 sabittir. Tahmin, profil etiketine göre seçilen hazır cümledir.
- Kayıt tektir: başka biri başlatınca öncekinin izlemesi durur.

Mappet API: `get`, `getPotion`, `set`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [requirePlayer()](requirePlayer.md)
- [getTarget()](getTarget.md)
- [getKnowledge()](getKnowledge.md)
- [listSize()](listSize.md)
- [listGet()](listGet.md)
- [hasTag()](hasTag.md)
- [applyPotion()](applyPotion.md)
- [distanceSq()](distanceSq.md)
- [getMotionSpeed()](getMotionSpeed.md)
- [getGameMode()](getGameMode.md)
- [isFlying()](isFlying.md)
- [getDirectionName()](getDirectionName.md)
- [predictMove()](predictMove.md) (2 parça)
- [saveState()](saveState.md)
- [loop()](loop.md)
- [main()](main.md)
- [stop()](stop.md)
