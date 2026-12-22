# uzaytasi.js — mesafe3() (satır 389)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesafe3(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
```
