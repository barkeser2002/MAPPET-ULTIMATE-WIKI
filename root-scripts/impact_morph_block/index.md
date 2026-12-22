# impact_morph_block.js

[← Master](../../wiki.md) · Ham kod: [impact_morph_block.js](../../raw/impact_morph_block.js)

[impact_morph](../impact_morph/index.md) işinin dönen sürümü: özneden 4 blok yukarıda, kendi düzleminde dönen bir resmi yaklaşık 4,5 saniye gösterir. 3 tick'te bir yeniden çizer, blok ya da varlık bırakmaz.

**Çalıştırma:** Merminin tetiklediği bir Mappet olayına bağlanır; denemek için `/mp script exec @p impact_morph_block`.

**Ayarlar:**

- `DURATION` = 60: süre (tick)
- `SPIN_PER_FRAME` = -24: kare başına derece
- `SPIN_AXIS`: `roll`, `yaw` ya da `pitch`
- `SCALE` = 3.0: boyut
- `RANGE` = 96: görünme uzaklığı

**Dikkat:**

- Oyuncuya dönme bu ayarla işlemez: `getEntities` 50 bloktan büyük yarıçapta boş liste döndürür. Aramadaki yarıçap 50 ya da altı olmalı.

Mappet API: `createMorph`, `getEntities`, `displayMorph`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [buildMorph()](buildMorph.md)
- [nearestPlayer()](nearestPlayer.md)
- [main()](main.md)
- [spinFrame()](spinFrame.md)
