# MercanRey5.js

[← Master](../../wiki.md) · Ham kod: [MercanRey5.js](../../raw/SUNUCU-SKR%C4%B0PTLER/MercanRey5.js)

"Jaque Mate": 28 blok çevredeki bütün canlıları yaklaşık 7,5 saniye yerinde ve bakışıyla kilitler, sonra bırakır. Çalıştıran bu sürede hız, direnç ve gece görüşü alır.

**Çalıştırma:** `/mp script exec @p MercanRey5`; `stop` herkesi erken bırakır.

**Ayarlar:**

- `RANGE` = 28: menzil (blok)
- `DURATION` = 100: süre (tick)
- `INTERVAL` = 2: yenileme aralığı (tick)

**Dikkat:**

- Çalıştıran süre dolmadan çıkarsa kayıt silinir ama kilitler açılmaz. Hedefler [unlockPosition](../../api/IScriptEntity/unlockPosition.md) ve `unlockRotation` ile elle çözülmeli.
- Yaratıkları ve NPC'leri de dondurur.
- Kayıt tektir: ikinci kişi başlatınca öncekinin dondurdukları serbest kalır.

Mappet API: `getPotion`, `set`, `get`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [requirePlayer()](requirePlayer.md)
- [distanceSq()](distanceSq.md)
- [applyPotion()](applyPotion.md)
- [collectTargets()](collectTargets.md)
- [snapshot()](snapshot.md)
- [freezeEntity()](freezeEntity.md)
- [releaseEntity()](releaseEntity.md)
- [saveState()](saveState.md)
- [releaseState()](releaseState.md)
- [loop()](loop.md)
- [main()](main.md)
- [stop()](stop.md)
