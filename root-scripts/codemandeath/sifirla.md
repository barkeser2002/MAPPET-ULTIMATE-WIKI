# codemandeath.js — sifirla() (satır 358)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function sifirla(p) {
    var h = AKTIF[ad(p)] || null;
    sSet(p, S_SAYI, "0");
    serbestBirak(p, h);
    if (!h) titleTemizle(p);
}
```
