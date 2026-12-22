# sandikbypolat.js — hedefBul() (satır 51)

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefBul(player)
{
    var ray = player.rayTraceBlock(AYAR.bakisMesafesi);

    if (ray !== null && ray !== undefined && ray.isBlock())
    {
        var b = ray.getBlock();

        return { x: b.x + 0.5, y: b.y + 1, z: b.z + 0.5 };
    }

    var look = player.getLook();
    var p = player.getPosition();

    return {
        x: p.x + look.x * 6,
        y: p.y,
        z: p.z + look.z * 6
    };
}
```
