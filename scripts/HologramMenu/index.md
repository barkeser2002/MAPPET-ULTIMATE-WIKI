# HologramMenu.js

[← Master](../../wiki.md) · Ham kod: [HologramMenu.js](../../raw/SUNUCU-SKR%C4%B0PTLER/HologramMenu.js)

Altı kutulu güvenlik paneli. Dört kutu Mappet olayı tetikler, ikisi bölge kalkanını açıp kapatır. Kalkan, kodda yazılı kutuya giren yetkisiz her canlıyı en yakın duvardan dışarı fırlatır.

**Çalıştırma:** `/mp script exec @p HologramMenu`. Yalnız `CONFIG.yetkili` listesindekiler açabilir.

**Ayarlar:**

- `kalkan_min`, `kalkan_max`: bölgenin iki köşesi
- `kalkan_itme_gucu` = 25: itme gücü

**Dikkat:**

- `LockDown`, `UnLockDown`, `CallGuard`, `UnCallGuard` olayları dünyada hazır olmalı.
- Kalkan her tick yaklaşık 1000 parçacık çağrısı yapar. Bellekte tutulur, sunucu yeniden başlayınca kapanır.
- 2 blokluk sınır payı dışarıda işlemez: canlı ancak içeri girince itilir, köşelerin dışında ise içeri doğru itilir.

Mappet API: `getParticleType`, `spawnParticles`, `get`, `createUI`, `set`, `getEntities`, `playSound`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [spawnFx()](spawnFx.md)
- [yetkiliMi()](yetkiliMi.md)
- [main()](main.md)
- [cizPanel()](cizPanel.md) (5 parça)
- [handler()](handler.md)
- [tiklandi()](tiklandi.md)
- [kalkanAktifEt()](kalkanAktifEt.md) (5 parça)
- [kalkanKapat()](kalkanKapat.md)
