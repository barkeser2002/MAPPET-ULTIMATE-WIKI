# GrimSlash.js

[← Master](../../wiki.md) · Ham kod: [GrimSlash.js](../../raw/SUNUCU-SKR%C4%B0PTLER/GrimSlash.js)

Önce `grimanimation` olayını tetikler. 3 saniye sonra çevredeki 15x15x9 blokluk alanı keser, ardından kesik 70 blok ileri gider ve değdiği oyuncularda `grimslashbig` olayını tetikler. Kırılan bloklar 5 saniye sonra geri gelir.

**Çalıştırma:** `/mp script exec @p GrimSlash`. Kesik, çalıştırıldığı andaki bakış yönüne gider.

**Ayarlar:**

- `scheduleScript(60, ...)`: bekleme (tick)
- `genislikX/Z/Y` = 7, 7, 4: yarı genişlikler
- `maxKesik` = 70: ileri menzil
- `kesikHiz` = 2: adım başına blok

**Dikkat:**

- Script hasar vermez; hasar `grimslashbig` olayına bağlıdır.
- Her blok için ayrı zamanlama kurar; yeni Mappet'in 1024 sınırı (`scripts.max_scheduled`) dolarsa hata verip yarıda kalır.

Mappet API: `getParticleType`, `spawnParticles`, `getBlock`, `setBlock`, `createBlockState`, `playSound`

## Parçalar
- [main()](main.md) (4 parça)
