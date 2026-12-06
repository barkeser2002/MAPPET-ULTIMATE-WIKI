# codemanbilgisayar.js — clamp() (satır 166)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function clamp(v, a, b) { v = Number(v); if (isNaN(v)) v = a; return v < a ? a : (v > b ? b : v); }
```
