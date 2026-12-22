# ezo3.js — enerjiKure() (satır 845)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiKure(w, x, y, z, radius, tick) {
    var adet = 24;

    for (var i = 0; i < adet; i++) {
        var yy = 1 - 2 * (i + 0.5) / adet;
        var rr = Math.sqrt(1 - yy * yy);
        var angle = i * 2.399963 + tick * 0.18;

        var px = x + Math.cos(angle) * rr * radius;
        var py = y + yy * radius;
        var pz = z + Math.sin(angle) * rr * radius;

        toz(
            w, px, py, pz,
            i % 4 === 0 ? ACIK_YESIL : YESIL,
            1
        );
    }

    toz(w, x, y, z, ACIK_YESIL, 3);

    if (tick % 2 === 0) {
        fx(w, "endRod", x, y, z, 2, 0.05, 0.05, 0.05, 0.01);
    }
}
```
