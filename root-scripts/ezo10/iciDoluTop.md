# ezo10.js — iciDoluTop() (satır 79)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

```javascript
// İçi dolu 3D top: hem dış kabukta hem iç hacimde nokta üretir
function iciDoluTop(w, cx, cy, cz, r, kabukNokta, icNokta, jitter) {
    if (r <= 0.05 || !w) return;

    var goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < kabukNokta; i++) {
        var yNorm = 1 - (i / Math.max(1, kabukNokta - 1)) * 2;
        var radiusAtY = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
        var theta = goldenAngle * i;

        yesilNokta(w,
            cx + Math.cos(theta) * radiusAtY * r,
            cy + yNorm * r,
            cz + Math.sin(theta) * radiusAtY * r,
            jitter);
    }

    for (var j = 0; j < icNokta; j++) {
        var rad = r * Math.cbrt(Math.random());
        var th = Math.random() * Math.PI * 2;
        var ph = Math.acos(2 * Math.random() - 1);

        yesilNokta(w,
            cx + rad * Math.sin(ph) * Math.cos(th),
            cy + rad * Math.cos(ph),
            cz + rad * Math.sin(ph) * Math.sin(th),
            jitter);
    }
}
```
