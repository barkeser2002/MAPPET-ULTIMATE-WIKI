# MercanRey4.js — getDirectionName() (satır 157)

[← MercanRey4.js](index.md) · [← Master](../../wiki.md)

```javascript
function getDirectionName(entity)
{
    var yaw = Number(entity.getYaw());
    yaw = ((yaw % 360) + 360) % 360;

    if (yaw >= 315 || yaw < 45) return "guney";
    if (yaw >= 45 && yaw < 135) return "bati";
    if (yaw >= 135 && yaw < 225) return "kuzey";

    return "dogu";
}
```
