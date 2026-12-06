# codemanbilgisayar.js — argb() (satır 244)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------- renk ----------
function argb(a, r, g, b) { return (((a & 255) << 24) | ((r & 255) << 16) | ((g & 255) << 8) | (b & 255)) >>> 0; }
```
