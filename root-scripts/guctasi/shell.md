# guctasi.js — shell() (satır 367)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function shell(w, cx, cy, cz, radius, n, type)
{
    var pt = ptype(type);
    var step = Math.max(1, Math.floor(SPH.length / n));

    for (var i = 0; i < SPH.length; i += step)
    {
        var s = SPH[i];

        w.spawnParticles(pt, true, cx + s[0] * radius, cy + s[1] * radius, cz + s[2] * radius, 1, 0, 0, 0, 0);
    }
}
```
