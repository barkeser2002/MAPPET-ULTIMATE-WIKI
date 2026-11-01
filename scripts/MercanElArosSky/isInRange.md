# MercanElArosSky.js — isInRange() (satır 58)

[← MercanElArosSky.js](index.md) · [← Master](../../wiki.md)

```javascript
function isInRange(target, center, range)
{
    if (target.getDimension() !== center.getDimension())
    {
        return false;
    }

    var a = target.getPosition();
    var b = center.getPosition();
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz <= range * range;
}
```
