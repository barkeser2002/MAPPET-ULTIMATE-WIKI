# GravitonCrush.js — bakis() (satır 37)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

```javascript
function bakis(p)
{
    var yaw = p.getYaw() * Math.PI / 180;
    var pitch = p.getPitch() * Math.PI / 180;

    return { x: -Math.sin(yaw) * Math.cos(pitch), y: -Math.sin(pitch), z: Math.cos(yaw) * Math.cos(pitch) };
}
```
