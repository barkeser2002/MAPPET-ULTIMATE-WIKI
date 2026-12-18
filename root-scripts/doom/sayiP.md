# doom.js — sayiP() (satır 2000)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayiP(v) { var n = Math.round(Number(v) * 1000) / 1000; return (n === Math.floor(n) ? n + ".0" : String(n)) + "f"; }
```
