# thanosay.js — ring() (satır 303)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function ring(w, cx, cy, cz, radius, n, type)
{
    var pt = ptype(type);

    for (var i = 0; i < n; i++)
    {
        var a = (i / n) * Math.PI * 2;

        w.spawnParticles(pt, true, cx + Math.cos(a) * radius, cy, cz + Math.sin(a) * radius, 1, 0, 0.1, 0, 0.02);
    }
}
```
