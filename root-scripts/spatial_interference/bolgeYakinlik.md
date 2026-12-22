# spatial_interference.js — bolgeYakinlik() (satır 307)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  BÖLGE ALGILAMA
//  Dönüş: -1 = dışarıda, 0..1 = içeride (1: tam merkez, 0: kenar)
// ---------------------------------------------------
function bolgeYakinlik(z, pos, dim)
{
    if (Number(dim) !== Number(z.dim)) return -1;

    var dx = Number(pos.x) - z.x;
    var dy = Number(pos.y) + 0.9 - z.y;
    var dz = Number(pos.z) - z.z;

    if (z.sek === "kutu")
    {
        var m = Math.max(Math.abs(dx) / Math.max(0.5, z.hx), Math.abs(dy) / Math.max(0.5, z.hy), Math.abs(dz) / Math.max(0.5, z.hz));

        return m <= 1 ? 1 - m : -1;
    }

    var d = Math.sqrt(dx * dx + dy * dy + dz * dz) / Math.max(0.5, z.r);

    return d <= 1 ? 1 - d : -1;
}
```
