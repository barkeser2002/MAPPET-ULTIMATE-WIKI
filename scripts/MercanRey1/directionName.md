# MercanRey1.js — directionName() (satır 558)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function directionName(entity)
{
    var yaw = Number(entity.getYaw());
    yaw = ((yaw % 360) + 360) % 360;

    if (yaw >= 315 || yaw < 45) return "guney";
    if (yaw >= 45 && yaw < 135) return "bati";
    if (yaw >= 135 && yaw < 225) return "kuzey";

    return "dogu";
}
```
