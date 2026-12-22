# ezo8.js — bogazEfekti() (satır 725)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function bogazEfekti(w, p, tick) {
    var q = konum(p);

    var cx = q.x;
    var cy = q.y + 1.42;
    var cz = q.z;

    var radius = Math.max(0.03, 0.34 - tick * 0.045);

    for (var i = 0; i < 22; i++) {
        var a = i * Math.PI * 2 / 22 + tick * 0.14;

        var px = cx + Math.cos(a) * radius;
        var py = cy + Math.sin(a * 2) * 0.045;
        var pz = cz + Math.sin(a) * radius;

        toz(
            w, px, py, pz,
            i % 2 === 0 ? ACIK_YESIL : YESIL,
            1
        );
    }

    if (tick < 7 && tick % 2 === 0) {
        fx(
            w, "happyVillager",
            cx, cy, cz,
            2,
            0.16, 0.13, 0.16,
            0.025
        );
    }
}
```
