# ezo3.js — carpmaEfekti() (satır 934)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function carpmaEfekti(w, x, y, z, tick) {
    var radius = 0.5 + tick * 0.28;

    for (var i = 0; i < 32; i++) {
        var a = i * Math.PI * 2 / 32;

        toz(
            w,
            x + Math.cos(a) * radius,
            y + Math.sin(a) * radius,
            z,
            ACIK_YESIL,
            1
        );

        toz(
            w,
            x,
            y + Math.cos(a) * radius,
            z + Math.sin(a) * radius,
            YESIL,
            1
        );
    }

    enerjiKure(
        w, x, y, z,
        Math.max(0.1, 0.65 - tick * 0.1),
        tick
    );

    fx(w, "happyVillager", x, y, z, 3, 0.3, 0.3, 0.3, 0.03);
}
```
