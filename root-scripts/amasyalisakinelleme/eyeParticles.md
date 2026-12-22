# amasyalisakinelleme.js — eyeParticles() (satır 1157)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function eyeParticles(p) {
    var pos = p.getPosition();
    var look = p.getLook();
    var len = Math.sqrt(look.x * look.x + look.z * look.z);

    if (len < 0.001) {
        return;
    }

    var lx = look.x / len;
    var lz = look.z / len;
    var sx = -lz;
    var sz = lx;
    var ey = pos.y + p.getEyeHeight() - 0.05;
    var fx = pos.x + lx * 0.3;
    var fz = pos.z + lz * 0.3;
    var w = p.getWorld();

    dust(w, fx + sx * 0.11, ey, fz + sz * 0.11);
    dust(w, fx - sx * 0.11, ey, fz - sz * 0.11);
}
```
