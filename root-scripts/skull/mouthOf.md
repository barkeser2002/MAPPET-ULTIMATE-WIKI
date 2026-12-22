# skull.js — mouthOf() (satır 201)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function mouthOf(F, ctr, size, e)
{
    var s = SKULL_STEP * size * e;

    return { x: ctr.x + F.fx * 0.2, y: ctr.y - 5 * s, z: ctr.z + F.fz * 0.2 };
}
```
