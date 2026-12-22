# ezo_kiskac.js — elKonum() (satır 428)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function elKonum(pl, B, ext) {
    var o = omuzPoz(pl), d = norm3(B.x - o.x, B.y - o.y, B.z - o.z), L = 0.5 + 0.6 * ext;
    var ex = o.x + d.x * L, ey = o.y + d.y * L, ez = o.z + d.z * L;
    var ax = o.x + o.fx * 0.1, ay = o.y - 0.55, az = o.z + o.fz * 0.1;
    var y = lerp(ay, ey, ext);
    if (ext < 1) y += Math.sin(ext * Math.PI) * 0.6;
    return { x: lerp(ax, ex, ext), y: y, z: lerp(az, ez, ext) };
}
```
