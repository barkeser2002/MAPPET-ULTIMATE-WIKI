# guctasi.js — segDist() (satır 256)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// noktanin dogru parcasina uzakligi
function segDist(px, py, pz, ax, ay, az, bx, by, bz)
{
    var vx = bx - ax, vy = by - ay, vz = bz - az;
    var wx = px - ax, wy = py - ay, wz = pz - az;
    var l2 = vx * vx + vy * vy + vz * vz;
    var t = l2 > 0 ? clamp((wx * vx + wy * vy + wz * vz) / l2, 0, 1) : 0;
    var dx = px - (ax + vx * t), dy = py - (ay + vy * t), dz = pz - (az + vz * t);

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
```
