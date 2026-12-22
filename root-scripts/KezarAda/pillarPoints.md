# KezarAda.js — pillarPoints() (satır 520)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function pillarPoints(x, y, z)
{
    return [
        { x: x + RITUAL_RADIUS, z: z },
        { x: x - RITUAL_RADIUS, z: z },
        { x: x, z: z + RITUAL_RADIUS },
        { x: x, z: z - RITUAL_RADIUS }
    ];
}
```
