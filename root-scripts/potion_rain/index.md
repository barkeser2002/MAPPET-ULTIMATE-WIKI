# potion_rain.js

[← Master](../../wiki.md) · Ham kod: [potion_rain.js](../../raw/potion_rain.js)

Gökten seçilen şeyi yağdırır: 18 tür (iksir, örs, TNT, tavuk, resim, skin, özel morph) ve 12 iksir seçeneği. Varsayılan 400 adet, tick başına 10, 25 blok yükseklikten 8 blokluk daireye düşer. Blok bozmaz; TNT yalnız varlıklara zarar verir.

**Çalıştırma:** Eşyanın üç sağ tık olayına `main` bağlanır. Sağ tık yağdırır, eğilerek sağ tık menüyü açar. Elle: `/mp script exec @p potion_rain`.

**Ayarlar:**

- `LIMITS`: adet, süre, hız, yükseklik ve alan sınırları
- `LOOK_DIST` = 60: nişan uzaklığı
- `TNT_POWER` = 2.5: patlama gücü
- `COOLDOWN_MS` = 3000: bekleme

**Dikkat:**

- Script adı `potion_rain` kalmalı; mermiler `impact` fonksiyonunu bu adla çağırır.
- Görsel türler Blockbuster ister, iki resim dış web adresinden gelir.

Mappet API: `get`, `set`, `getParticleType`, `createCompound`, `playSound`, `createUI`, `createMorph`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (8 parça)
- [now()](now.md)
- [trim()](trim.md)
- [fx3()](fx3.md)
- [q()](q.md) (11 parça)
- [setLabel()](setLabel.md)
- [uiHandler()](uiHandler.md) (2 parça)
