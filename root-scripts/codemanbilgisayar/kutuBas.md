# codemanbilgisayar.js — kutuBas() (satır 2650)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kutuBas(dz, x0, y0, x1, y1, ri, boyut, ayna) {
    cizgiBas(dz, x0, y0, x1, y0, ri, boyut, ayna); cizgiBas(dz, x1, y0, x1, y1, ri, boyut, ayna);
    cizgiBas(dz, x1, y1, x0, y1, ri, boyut, ayna); cizgiBas(dz, x0, y1, x0, y0, ri, boyut, ayna);
}
```
