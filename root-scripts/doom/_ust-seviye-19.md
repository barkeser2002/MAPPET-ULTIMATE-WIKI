# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 19/19 · [önceki](_ust-seviye-18.md)

```javascript
// ============================================================================
//  CURSE  (fonksiyon: lanet)
// ============================================================================
// ============================================================================
//  DEATH RAY  (fonksiyon: isin)
// ============================================================================
// ============================================================================
//  JUDGMENT  (fonksiyon: ulti)
// ============================================================================
// Yetenek kimligi -> islev. Imza: (c, oyuncu, durum, yetenek, tusAsagiMi)
var YF = {
    blink: yBlink,
    shock: yShock,
    blast: yBlast,
    kalkan: yKalkan,
    bot: yBot,
    tk: yTk,
    portal: yPortal,
    bolt: yBolt,
    lanet: yLanet,
    isin: yIsin,
    ulti: yUlti
};
// ============================================================================
//  AYAR PANELI  (fonksiyon: panel)
// ============================================================================
var PANEL = { W: 320, H: 248, kartX: 10, kartY: 50, kartW: 148, kartH: 18, kartAra: 20, dugmeY: 224 };
```
