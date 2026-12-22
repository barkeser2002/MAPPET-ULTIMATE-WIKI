# mask.js — inView() (satır 214)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
// hedef, bakan oyuncunun gorus acisinda mi?
function inView(viewer, target, coneDeg)
{
    var vp = viewer.getPosition(), tp = target.getPosition();
    var ex = vp.x, ey = vp.y + viewer.getEyeHeight(), ez = vp.z;
    var dx = tp.x - ex, dy = tp.y + 1.0 - ey, dz = tp.z - ez;
    var len = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (len < 1.0) return true;

    var yaw = viewer.getYaw() * Math.PI / 180, pitch = viewer.getPitch() * Math.PI / 180;
    var lx = -Math.sin(yaw) * Math.cos(pitch), ly = -Math.sin(pitch), lz = Math.cos(yaw) * Math.cos(pitch);
    var dot = (dx * lx + dy * ly + dz * lz) / len;

    return dot >= Math.cos((coneDeg / 2) * Math.PI / 180);
}
```
