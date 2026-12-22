# mask.js — dist() (satır 206)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function dist(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
```
