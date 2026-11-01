# MercanMappetSkyChanger.js — isInRange() (satır 115)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function isInRange(target, setter, range)
{
    if (range <= 0)
    {
        return true;
    }

    if (target.getDimension() !== setter.getDimension())
    {
        return false;
    }

    var a = target.getPosition();
    var b = setter.getPosition();
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz <= range * range;
}
```
