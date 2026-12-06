# codemanbilgisayar.js — sayfaYon() (satır 3232)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayfaYon(v, yon, max) { return clamp((v || 0) + (yon === "+" ? 1 : -1), 0, max === undefined ? 999 : max); }
```
