# IstanbulBeyefendisi.js — gecisEfekti() (satır 1034)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecisEfekti(p, onceki, yeni)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    if (yeni === "kalkis")
    {
        ses(world, "entity.firework.launch", x, y, z, 0.2, 1.6);
        puf(world, x, y, z);
    }
    else if (yeni === "yukselis")
    {
        ses(world, "entity.firework.launch", x, y, z, 0.3, 1.2);
    }
    else if (yeni === "hizli")
    {
        puf(world, x, y + 0.8, z);
    }
    else if (yeni === "dalis")
    {
        ses(world, "item.elytra.flying", x, y, z, 0.3, 1.3);
    }
    else if (yeni === "inis")
    {
        ses(world, "block.cloth.step", x, y, z, 0.5, 1.0);
        puf(world, x, y, z);
    }
}
```
