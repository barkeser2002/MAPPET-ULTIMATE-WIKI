# amasyalimentalhistory.js — mesafe() (satır 917)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesafe(a, b)
{
    var pa = a.getPosition(), pb = b.getPosition();
    var dx = pa.x - pb.x, dy = pa.y - pb.y, dz = pa.z - pb.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
```
