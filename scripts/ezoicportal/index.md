# ezoicportal.js

[← Master](../../wiki.md) · Ham kod: [ezoicportal.js](../../raw/SUNUCU-SKR%C4%B0PTLER/ezoicportal.js)

Bakılan noktada (32 blok, yoksa 4 blok önde) yeşil parçacıklardan insan boyunda bir portal çizer. Yaklaşık 1,5 saniyede açılır, 1 dakika durur; kodda yazılı tek bir oyuncu 1 blok yaklaşırsa erken kapanır. Kimseyi ışınlamaz.

**Çalıştırma:** Portalın çıkacağı yere bakıp çalıştır: `/mp script exec @p ezoicportal`.

**Ayarlar:**

- `maxTicks` = 600: açık kalma (adım)
- `radiusX` = 0.65, `radiusY` = 1.1: yarı genişlik ve yükseklik
- `points` = 35: parçacık sayısı

**Dikkat:**

- Açılış sesi `entity.enderman.teleport` 1.12.2'de yok (doğrusu `entity.endermen.teleport`), duyulmaz.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `playSound`, `getParticleType`, `spawnParticles`

## Parçalar
- [main()](main.md) (3 parça)
- [drawPortal()](drawPortal.md)
