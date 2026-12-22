# KezarAda.js — distanceSqBetween() (satır 831)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function distanceSqBetween(a, b)
{
    var ap = getPos(a);
    var bp = getPos(b);
    var dx = ap.x - bp.x;
    var dy = ap.y - bp.y;
    var dz = ap.z - bp.z;
    return dx * dx + dy * dy + dz * dz;
}
```
