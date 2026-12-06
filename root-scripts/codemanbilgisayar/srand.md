# codemanbilgisayar.js — srand() (satır 1346)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// deterministik sahte rastgele
function srand(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
```
