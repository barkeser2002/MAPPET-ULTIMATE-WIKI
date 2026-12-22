# uzaytasi.js — portalIcinde() (satır 1195)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalIcinde(e, x, y, z, v, r, cy)
{
    var q = e.getPosition();
    var dx = q.x - x, dz = q.z - z, dy = (q.y + 0.9) - cy;
    var dn = dx * v.fx + dz * v.fz;
    var dr = dx * v.rx + dz * v.rz;

    return Math.abs(dn) <= 0.9 && Math.sqrt(dr * dr + dy * dy) <= r;
}
```
