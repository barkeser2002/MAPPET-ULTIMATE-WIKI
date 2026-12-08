# doom.js — portalCiz() (satır 2953)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalCiz(w, pt, t, cift, k)
{
    var u = { x: pt.rx, y: 0, z: pt.rz };
    var yr = CFG.portalYaricap;

    cember(w, k, pt, u, YUKARI, yr, 14, t * 0.1);

    if (!cift)
    {
        // Tek portal: sonuk, eslesmeyi bekliyor
        toz(w, RENK.gri, pt.x + rnd(-0.5, 0.5) * u.x, pt.y + rnd(-0.6, 0.6), pt.z + rnd(-0.5, 0.5) * u.z);

        return;
    }

    // Ice dogru donen sarmal
    for (var i = 0; i < 3; i++)
    {
        var f = 1 - ((t * 0.04 + i / 3) % 1);
        var a = t * 0.25 + i * 2.094;
        var ca = Math.cos(a) * yr * f, sa = Math.sin(a) * yr * f;

        toz(w, RENK.acik, pt.x + u.x * ca, pt.y + sa, pt.z + u.z * ca);
    }

    par(w, "portal", pt.x, pt.y, pt.z, 2, 0.3, 0.5, 0.3, 0.3);
}
```
