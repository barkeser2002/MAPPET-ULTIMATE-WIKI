# codemanbilgisayar.js — fircaBas() (satır 2633)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function fircaBas(dz, x, y, ri, boyut, ayna) {
    var b = -Math.floor((boyut - 1) / 2);
    for (var oy = 0; oy < boyut; oy++) for (var ox = 0; ox < boyut; ox++) {
        pxYaz(dz, x + b + ox, y + b + oy, ri);
        if (ayna) pxYaz(dz, CONFIG.tuvalW - 1 - (x + b + ox), y + b + oy, ri);
    }
}
```
