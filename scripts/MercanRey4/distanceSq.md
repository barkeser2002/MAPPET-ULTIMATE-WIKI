# MercanRey4.js — distanceSq() (satır 117)

[← MercanRey4.js](index.md) · [← Master](../../wiki.md)

```javascript
function distanceSq(a, b)
{
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz;
}
```
