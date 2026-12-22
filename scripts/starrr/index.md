# starrr.js

[← Master](../../wiki.md) · Ham kod: [starrr.js](../../raw/SUNUCU-SKR%C4%B0PTLER/starrr.js)

30 blok içindeki `athenastudios:worldbuster` bloklarını emer. En az bir blok bulursa alarm ve uyarı yazısıyla 10 saniye şarj olur, sonra oyuncunun yerinde 40 blok yarıçaplı patlama yapar: 45 blok içindeki canlılara 2000 hasar. Alan 4 saniye sonra kat kat geri yüklenir.

**Çalıştırma:** Blokların yanında çalıştır: `/mp script exec @p starrr`. Blok yoksa hiçbir şey olmaz.

**Ayarlar:**

- `radius` = 30: emme yarıçapı
- `orbitDuration` = 200: şarj (tick)
- `expRadius` = 40: patlama yarıçapı
- `damage(2000.0)`: hasar

**Dikkat:**

- Tek tick'te 250 binden çok blok taranıp silinebilir; sunucu donabilir.
- Emilen bloklar ve sandık içerikleri geri gelmez.
- Kodda yazılı tek bir oyuncu hasardan muaftır.

Mappet API: `getParticleType`, `createBlockState`, `getBlock`, `setBlock`, `playSound`, `getEntities`

## Parçalar
- [main()](main.md) (6 parça)
