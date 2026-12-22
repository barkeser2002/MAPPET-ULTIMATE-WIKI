# lokianimasyon.js — surekliEfekt() (satır 1109)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](surekliEfekt-2.md)

```javascript
function surekliEfekt(p, durum, d)
{
    if (!EFEKT) return;

    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    if (durum === "hizli")
    {
        par(world, "happyVillager", x, y + 0.8, z, 2, 0.2, 0.2, 0.2, 0.03);
        par(world, "fireworksSpark", x, y + 0.8, z, 1, 0.3, 0.3, 0.3, 0.05);
    }
    else if (durum === "yukselis")
    {
        par(world, "happyVillager", x, y + 0.1, z, 3, 0.2, 0.1, 0.2, 0.05);
        par(world, "fireworksSpark", x, y + 0.2, z, 2, 0.3, 0.1, 0.3, 0.05);
    }
    else if (durum === "dalis")
    {
        par(world, "happyVillager", x, y + 1.4, z, 3, 0.3, 0.3, 0.3, 0.03);
        par(world, "portal", x, y + 1.0, z, 2, 0.2, 0.2, 0.2, 0.2);
    }
    else if (durum === "hover")
    {
        if (d.sayac % 3 === 0)
        {
            // iki elde d\u00f6nen sihir
            var a = d.t * 0.2;

            par(world, "happyVillager", x + Math.cos(a) * 0.95, y + 1.0 + 0.2 * sn(a * 2), z + Math.sin(a) * 0.95, 1, 0, 0.03, 0, 0.01);
            par(world, "happyVillager", x - Math.cos(a) * 0.95, y + 1.0 + 0.2 * sn(a * 2 + 1.5), z - Math.sin(a) * 0.95, 1, 0, 0.03, 0, 0.01);
        }
```
