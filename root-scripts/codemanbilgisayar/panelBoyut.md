# codemanbilgisayar.js — panelBoyut() (satır 1457)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  YERLESIM (ekran boyutuna gore)
// =====================================================================
function panelBoyut(ekran) {
    var sw = ekran[0], sh = ekran[1];
    var W = clamp(Math.floor(sw - 10), CONFIG.minW, CONFIG.maxW);
    var H = clamp(Math.floor(sh - 8), CONFIG.minH, CONFIG.maxH);
    return [W, H];
}
```
