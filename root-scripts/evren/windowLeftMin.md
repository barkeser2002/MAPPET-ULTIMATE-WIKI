# evren.js — windowLeftMin() (satır 2199)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  SAVAŞLAR
// ---------------------------------------------------------------------
function windowLeftMin(b) { return Math.max(0, Math.ceil((b.ts + CFG.RP_WINDOW_MIN * 60000 - now()) / 60000)); }
```
