# MercanRey5.js — distanceSq() (satır 18)

[← MercanRey5.js](index.md) · [← Master](../../wiki.md)

```javascript
function distanceSq(a, b)
{
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz;
}
```
