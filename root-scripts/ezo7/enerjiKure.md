# ezo7.js — enerjiKure() (satır 1018)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiKure(w, x, y, z, radius, tick) {
    for (var i = 0; i < 22; i++) {
        var yy = 1 - 2 * (i + 0.5) / 22;
        var rr = Math.sqrt(1 - yy * yy);
        var a = i * 2.399963 + tick * 0.18;

        toz(
            w,
            x + Math.cos(a) * rr * radius,
            y + yy * radius,
            z + Math.sin(a) * rr * radius,
            i % 3 === 0 ? ACIK_YESIL : YESIL,
            1
        );
    }

    toz(w, x, y, z, ACIK_YESIL, 3);
}
```
