# codemanmarket.js — sayi() (satır 55)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayi(v, def) { if (v === null || v === undefined || v === "") return def; var n = Number(v); return isNaN(n) ? def : n; }
```
