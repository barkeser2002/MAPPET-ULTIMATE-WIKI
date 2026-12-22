# animasyonamasyali.js — surekliEfekt() (satır 1027)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](surekliEfekt-2.md)

```javascript
function surekliEfekt(p, durum, d)
{
    if (!EFEKT) return;

    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    if (durum === "hizli")
    {
        par(world, "cloud", x, y + 0.8, z, 2, 0.2, 0.2, 0.2, 0.02);
        par(world, "happyVillager", x, y + 0.8, z, 1, 0.3, 0.3, 0.3, 0.05);
    }
    else if (durum === "yukselis")
    {
        par(world, "cloud", x, y + 0.1, z, 3, 0.2, 0.1, 0.2, 0.05);
        par(world, "happyVillager", x, y + 0.2, z, 2, 0.3, 0.1, 0.3, 0.05);
    }
    else if (durum === "dalis")
    {
        par(world, "cloud", x, y + 1.4, z, 3, 0.3, 0.3, 0.3, 0.03);
        par(world, "smoke", x, y + 1.0, z, 1, 0.2, 0.2, 0.2, 0.02);
    }
    else if (durum === "hover")
    {
        if (d.sayac % 4 === 0)
        {
            var a = d.t * 0.15;

            par(world, "happyVillager", x + Math.cos(a) * 0.7, y + 0.05, z + Math.sin(a) * 0.7, 1, 0, 0.05, 0, 0.01);
            par(world, "happyVillager", x - Math.cos(a) * 0.7, y + 0.05, z - Math.sin(a) * 0.7, 1, 0, 0.05, 0, 0.01);
        }

        if (d.sayac % 12 === 0) par(world, "endRod", x + (Math.random() - 0.5) * 0.6, y + 0.1, z + (Math.random() - 0.5) * 0.6, 1, 0, 0.05, 0, 0.01);
    }
    else if (durum === "kosu")
    {
        if (d.sayac % 4 === 0) par(world, "smoke", x, y + 0.1, z, 2, 0.2, 0.02, 0.2, 0.01);
    }
    else if (durum === "ucus")
    {
        if (d.sayac % 3 === 0) par(world, "happyVillager", x, y + 0.8, z, 1, 0.25, 0.25, 0.25, 0.03);
    }

    // Çakılış şok dalgası: genişleyen yeşil halka
    if (d.halkaBas >= 0)
    {
        var gec = d.t - d.halkaBas;
```
