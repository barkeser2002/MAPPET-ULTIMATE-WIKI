# MercanElArosWorldFade.js — isInZone() (satır 301)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function isInZone(target, center)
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

    return dx * dx + dy * dy + dz * dz <= RADIUS * RADIUS;
}
```
