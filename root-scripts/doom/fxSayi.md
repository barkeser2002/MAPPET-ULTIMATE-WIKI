# doom.js — fxSayi() (satır 1478)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxSayi(v) { var n = Math.round(Number(v) * 1000) / 1000; return (n === Math.floor(n) ? n + ".0" : String(n)) + "f"; }
```
