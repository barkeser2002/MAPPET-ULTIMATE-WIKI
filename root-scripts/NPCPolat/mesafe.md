# NPCPolat.js — mesafe() (satır 553)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesafe(a, b)
{
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
```
