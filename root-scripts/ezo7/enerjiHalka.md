# ezo7.js — enerjiHalka() (satır 995)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiHalka(w, x, y, z, radius, tick, axis, renk) {
    for (var i = 0; i < 16; i++) {
        var a = i * Math.PI * 2 / 16 + tick * 0.2;

        var px = x;
        var py = y;
        var pz = z;

        if (axis === 0) {
            px += Math.cos(a) * radius;
            py += Math.sin(a) * radius;
        } else if (axis === 1) {
            px += Math.cos(a) * radius;
            pz += Math.sin(a) * radius;
        } else {
            py += Math.cos(a) * radius;
            pz += Math.sin(a) * radius;
        }

        toz(w, px, py, pz, renk, 1);
    }
}
```
