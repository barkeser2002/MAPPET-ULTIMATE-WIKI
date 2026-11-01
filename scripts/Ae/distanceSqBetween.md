# Ae.js — distanceSqBetween() (satır 670)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function distanceSqBetween(a, b)
{
    try
    {
        var ap = a.getPosition();
        var bp = b.getPosition();
        var dx = ap.x - bp.x;
        var dy = ap.y - bp.y;
        var dz = ap.z - bp.z;
        return dx * dx + dy * dy + dz * dz;
    }
    catch (e) {}

    return 999999999.0;
}
```
