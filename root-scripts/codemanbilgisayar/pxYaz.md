# codemanbilgisayar.js — pxYaz() (satır 2629)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// boyama islemleri (px dizesi uzerinde)
function pxYaz(dz, x, y, ri) {
    if (x < 0 || y < 0 || x >= CONFIG.tuvalW || y >= CONFIG.tuvalH) return;
    dz[y * CONFIG.tuvalW + x] = PALET_HARF.charAt(ri);
}
```
