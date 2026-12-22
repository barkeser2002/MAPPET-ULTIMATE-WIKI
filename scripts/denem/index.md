# denem.js

[← Master](../../wiki.md) · Ham kod: [denem.js](../../raw/SUNUCU-SKR%C4%B0PTLER/denem.js)

[alan.js](../alan/index.md) büyüsünün deneme sürümü: hasar 30'a inmiş, hedefe 8 saniye Wither III verilmek istenmiş, hedef üstündeki patlama parçacıkları kaldırılmış. Çember aynı: 25 blok, 2,5 saniye. Blok bozmaz.

**Çalıştırma:** Merkez olacak oyuncu üzerinde: `/mp script exec @p denem`.

**Ayarlar:**

- `DAMAGE_AMOUNT` = 30: hasar
- `WITHER_DURATION` = 160: Wither süresi (tick)
- `WITHER_AMPLIFIER` = 2: Wither seviyesi

**Dikkat:**

- `addStatusEffect` Mappet'te yok. İlk hedef hasar aldıktan sonra script hatayla durur: Wither verilmez, öteki hedefler hasar almaz, patlama görünmez. Doğru yöntem `applyPotion`.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `playSound`, `getParticleType`, `spawnParticles`, `spawnEntity`, `getEntities`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [main()](main.md)
- [spawnAreaParticle()](spawnAreaParticle.md)
- [runChargeField()](runChargeField.md) (2 parça)
- [detonateArea()](detonateArea.md) (2 parça)
- [runShockwave()](runShockwave.md)
- [runExplosionParticles()](runExplosionParticles.md) (2 parça)
