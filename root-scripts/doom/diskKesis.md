# doom.js — diskKesis() (satır 1435)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Isin s'den d yonunde portal diskini keser mi: mesafe ya da -1
function diskKesis(pt, s, d, maks)
{
    var payda = d.x * pt.nx + d.z * pt.nz;

    if (Math.abs(payda) < 0.0001) return -1;

    var t = ((pt.x - s.x) * pt.nx + (pt.z - s.z) * pt.nz) / payda;

    if (t < 0.25 || t > maks) return -1;

    var qx = s.x + d.x * t - pt.x, qy = s.y + d.y * t - pt.y, qz = s.z + d.z * t - pt.z;

    if (qx * qx + qy * qy + qz * qz > CFG.portalYaricap * CFG.portalYaricap) return -1;

    return t;
}
```
