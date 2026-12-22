# skull.js — distPointSeg() (satır 263)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function distPointSeg(px, py, pz, ax, ay, az, bx, by, bz)
{
    var vx = bx - ax, vy = by - ay, vz = bz - az;
    var wx = px - ax, wy = py - ay, wz = pz - az;
    var l2 = vx * vx + vy * vy + vz * vz;
    var t = l2 > 0 ? (wx * vx + wy * vy + wz * vz) / l2 : 0;

    t = Math.max(0, Math.min(1, t));

    var cx = ax + vx * t - px, cy = ay + vy * t - py, cz = az + vz * t - pz;

    return Math.sqrt(cx * cx + cy * cy + cz * cz);
}
```
