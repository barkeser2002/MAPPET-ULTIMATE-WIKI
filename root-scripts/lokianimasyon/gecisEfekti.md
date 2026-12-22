# lokianimasyon.js — gecisEfekti() (satır 1078)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecisEfekti(p, onceki, yeni)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    if (yeni === "kalkis")
    {
        ses(world, "entity.firework.launch", x, y, z, 0.35, 1.5);
        sihirHalkasi(world, x, y, z, 0.7, 12);
    }
    else if (yeni === "yukselis")
    {
        ses(world, "entity.firework.launch", x, y, z, 0.6, 1.0);
        sihirHalkasi(world, x, y, z, 0.5, 8);
    }
    else if (yeni === "hizli")
    {
        isinlanma(world, x, y, z);
    }
    else if (yeni === "dalis")
    {
        ses(world, "item.elytra.flying", x, y, z, 0.4, 1.3);
    }
    else if (yeni === "inis")
    {
        ses(world, "entity.player.small_fall", x, y, z, 0.5, 1.1);
        par(world, "happyVillager", x, y + 0.1, z, 6, 0.4, 0.05, 0.4, 0.02);
    }
}
```
