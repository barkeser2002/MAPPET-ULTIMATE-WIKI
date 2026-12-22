# commandhava.js

[← Master](../../wiki.md) · Ham kod: [commandhava.js](../../raw/SUNUCU-SKR%C4%B0PTLER/commandhava.js)

Oyuncunun baktığı yöne hasarsız, yerçekimsiz bir Blockbuster mermisi atar. Mermi bir varlığa çarpınca en yakın oyuncuda (`@p`) kodda yazılı bir Mappet olayı tetiklenir.

**Çalıştırma:** `/mp script exec @p commandhava` ya da eşya tetikleyicisi. Blockbuster kurulu olmalı.

**Ayarlar:**

- `Speed` = 2.0: mermi hızı
- `ImpactEntityCommand`: çarpınca çalışan komut

**Dikkat:**

- `@p` çarpılan varlığı değil en yakın oyuncuyu seçer; mermi bir mob'a çarparsa olay yakındaki başka bir oyuncuda tetiklenebilir.
- Olayın kendisi bu dosyada yok.

Mappet API: `shootBBGunProjectile`

## Parçalar
- [main()](main.md)
