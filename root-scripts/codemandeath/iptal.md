# codemandeath.js — iptal() (satır 351)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function iptal(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) return;
    serbestBirak(p, AKTIF[ad(p)] || null);
}
```
