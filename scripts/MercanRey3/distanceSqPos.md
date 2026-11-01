# MercanRey3.js — distanceSqPos() (satır 23)

[← MercanRey3.js](index.md) · [← Master](../../wiki.md)

```javascript
function distanceSqPos(a, x, y, z)
{
    var dx = a.x - x;
    var dy = a.y - y;
    var dz = a.z - z;

    return dx * dx + dy * dy + dz * dz;
}
```
