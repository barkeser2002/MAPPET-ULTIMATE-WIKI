# MercanRey3.js

[← Master](../../wiki.md) · Ham kod: [MercanRey3.js](../../raw/SUNUCU-SKR%C4%B0PTLER/MercanRey3.js)

"Insignia de Caballero": bakılan yere 5,5 blok yarıçaplı, yaklaşık 36 saniyelik görünmez bir işaret bırakır. İçindeki canlılar yavaşlar, kör olur, zayıflar. Çıkan canlının bakışı 100 ile 179 derece arası döner, mide bulantısı ve 4 hasar alır.

**Çalıştırma:** Yere bakıp `/mp script exec @p MercanRey3`; 24 blok içinde blok yoksa ayağının dibine kurulur. `stop` kaldırır.

**Ayarlar:**

- `RADIUS` = 5.5: yarıçap (blok)
- `DURATION` = 600: süre (tick)
- `INTERVAL` = 5: denetim aralığı (tick)

**Dikkat:**

- Yaratıkları ve NPC'leri de etkiler, yalnız kuran muaftır.
- Yerde parçacık ya da blok yok; içerideki oyuncu yalnız eylem çubuğu yazısı görür.
- Kuran oyuncu çıkarsa işaret silinir.

Mappet API: `getPotion`, `random`, `getEntities`, `get`, `set`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [requirePlayer()](requirePlayer.md)
- [keyFor()](keyFor.md)
- [distanceSqPos()](distanceSqPos.md)
- [applyPotion()](applyPotion.md)
- [getMarkPosition()](getMarkPosition.md)
- [slowInside()](slowInside.md)
- [punishLeaving()](punishLeaving.md)
- [findAffected()](findAffected.md)
- [loop()](loop.md)
- [main()](main.md)
- [stop()](stop.md)
