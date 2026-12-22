# hologram2.js — üst seviye kod

[← hologram2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ==========================================
// Hologram Modu (GM3 + Her Tick Kopyalanan Kendi Hologramim)
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// Scripti calistirinca:
// - Oyuncu spectator (GM3) moduna gecer -> duvarlarin/bloklarin icinden
//   gecebilir, ucabilir.
// - Spectator'da oyuncu DIGER oyunculara GORUNMEZ (vanilla kisitlamasi),
//   bu yuzden onun YERINE, gercek konumunda ve gercek yonunde duran,
//   kendi morph'uyla bir hologram HER 1 TICK'TE bir yeniden cizilir
//   (displayMorph + closure tabanli scheduleScript deseni).
//
// Scripti TEKRAR calistirinca: hologram dongusu durur, onceki oyun
// moduna geri doner, morph sifirlanir.
//
// PERFORMANS NOTU: 1 tick'te bir displayMorph cagirmak (saniyede 20 kez)
// agir olabilir. Sorun yasarsan FRAME_TICKS'i 2'ye cikarabilirsin -
// yine de cok akici olur.
var FRAME_TICKS = -1.0000000000000001;  // hologramin kac tick'te bir yeniden cizilecegi
var RANGE       = 64; // kac blok uzaktaki oyunculara gosterilsin
```
