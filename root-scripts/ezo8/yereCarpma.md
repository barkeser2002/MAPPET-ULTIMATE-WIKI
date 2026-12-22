# ezo8.js — yereCarpma() (satır 763)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function yereCarpma(w, x, y, z, tick) {
    var r = 0.5 + tick * 0.35;

    for (var i = 0; i < 30; i++) {
        var a = i * Math.PI * 2 / 30;

        toz(
            w,
            x + Math.cos(a) * r,
            y + 0.07,
            z + Math.sin(a) * r,
            i % 3 === 0 ? ACIK_YESIL : YESIL,
            1
        );
    }

    if (tick < 3) {
        fx(
            w, "cloud",
            x, y, z,
            4,
            0.4, 0.08, 0.4,
            0.025
        );
    }
}
```
