# skull.js — frame() (satır 179)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- geometri
function frame(p)
{
    var pos = p.getPosition(), yaw = p.getYaw() * Math.PI / 180;

    return {
        px: pos.x, py: pos.y, pz: pos.z,
        fx: -Math.sin(yaw), fz: Math.cos(yaw),      // ileri
        rx: -Math.cos(yaw), rz: -Math.sin(yaw)      // sag
    };
}
```
