# BakBana.js — main() (satır 1)

[← BakBana.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var source = c.getSubject();
    var result = source.rayTrace(64);

    if (!result || !result.isEntity()) return;

    var target = result.getEntity();
    if (!target || !target.isPlayer()) return;
    if (target.isSame(source)) return;

    var sourcePos = source.getPosition();
    var targetPos = target.getPosition();

    var dx = sourcePos.x - targetPos.x;
    var dy = (sourcePos.y + source.getEyeHeight()) - (targetPos.y + target.getEyeHeight());
    var dz = sourcePos.z - targetPos.z;
    var flat = Math.sqrt(dx * dx + dz * dz);

    var yaw = Math.atan2(-dx, dz) * 180 / Math.PI;
    var pitch = -Math.atan2(dy, flat) * 180 / Math.PI;

    target.setRotations(pitch, yaw, yaw);
    target.lockRotation(yaw, pitch, yaw);
}
```
