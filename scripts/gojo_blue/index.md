# gojo_blue.js

[← Master](../../wiki.md) · Ham kod: [gojo_blue.js](../../raw/SUNUCU-SKR%C4%B0PTLER/gojo_blue.js)

Göz hizasından çıkıp yaklaşık 1,5 saniyede yaklaşık 35 blok ilerleyen mavi küre. 12 blok içindekileri çeker, 2 blok yakınındakine her adımda 35 hasar uygular. Yolundaki 7x7x7 blokluk alanı siler, bitince 4 saniye sonra geri koyar.

**Çalıştırma:** Bakılan yöne gider: `/mp script exec @p gojo_blue`.

**Ayarlar:**

- `maxDistance` = 35: menzil
- `speed` = 2.2: adım başına blok
- `pullRadius` = 12: çekim yarıçapı
- `r` = 3: silinen alan

**Dikkat:**

- Her blok için ayrı iş zamanlar; 1024'ten fazla blok silinirse yeni Mappet'te `scripts.max_scheduled` sınırı aşılır ve kalanlar geri gelmez.
- `ctx._t` saklanamadığı için girdap konumu `NaN` olur; yalnız merkez parçacıkları çizilir.
- Adı kodda yazılı bir oyuncu etkilenmez.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `getParticleType`, `spawnParticles`, `getEntities`, `getBlock`, `setBlock`, `createBlockState`, `playSound`

## Parçalar
- [main()](main.md) (3 parça)
