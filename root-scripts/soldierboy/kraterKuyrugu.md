# soldierboy.js — kraterKuyrugu() (satır 1210)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// merkezde kase seklinde krater
function kraterKuyrugu(rec)
{
    var g = Math.floor(rec.gy);
    var D = AYAR.kraterDerinlik[rec.lvl];
    var kr = Math.round(rec.R * 0.34);

    halkaSatirlari(rec, 0, kr, g - Math.round(D * 0.45), g - AYAR.yikimDerinlik - 1);
    halkaSatirlari(rec, 0, Math.round(kr * 0.7), g - Math.round(D * 0.75), g - Math.round(D * 0.45) - 1);
    halkaSatirlari(rec, 0, Math.round(kr * 0.4), g - D, g - Math.round(D * 0.75) - 1);
}
```
