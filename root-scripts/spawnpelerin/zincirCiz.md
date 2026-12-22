# spawnpelerin.js — zincirCiz() (satır 893)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function zincirCiz(w, a, b, tt, sag)
{
    var dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var n = Math.max(2, Math.round(L / 0.3));

    for (var i = 0; i <= n; i++)
    {
        var f = i / n;
        var d = Math.sin(f * Math.PI) * sag;

        toz(w, a[0] + dx * f, a[1] + dy * f - d, a[2] + dz * f, i % 2 ? CELIK : KIRMIZI);

        if (i % 5 === 0) toz(w, a[0] + dx * f + rnd(-0.06, 0.06), a[1] + dy * f - d + 0.08, a[2] + dz * f, YESIL);
    }
}
```
