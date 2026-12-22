# IstanbulBeyefendisi.js — surekliEfekt() (satır 1064)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
function surekliEfekt(p, durum, d)
{
    if (!EFEKT) return;

    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    if (durum === "hizli")
    {
        par(world, "cloud", x, y + 0.8, z, 1, 0.2, 0.2, 0.2, 0.02);
        if (d.sayac % 4 === 0) par(world, "fireworksSpark", x, y + 0.8, z, 1, 0.3, 0.3, 0.3, 0.03);
    }
    else if (durum === "ucus")
    {
        if (d.sayac % 4 === 0) par(world, "cloud", x, y + 0.6, z, 1, 0.2, 0.2, 0.2, 0.02);
    }
    else if (durum === "yukselis" || durum === "dalis")
    {
        if (d.sayac % 3 === 0) par(world, "fireworksSpark", x, y + 0.5, z, 1, 0.3, 0.3, 0.3, 0.04);
    }
    else if (durum === "kosu")
    {
        if (d.sayac % 4 === 0) par(world, "cloud", x, y + 0.1, z, 1, 0.15, 0.02, 0.15, 0.01);
    }
    else if (durum === "hover")
    {
        if (d.sayac % 12 === 0) par(world, "cloud", x, y + 0.1, z, 1, 0.2, 0.02, 0.2, 0.01);
    }
    else if (durum === "bekle")
    {
        // Sapka selaminde sapkanin ustunde tek bir ince parilti
        var sapka = darbe(d.t * 0.007 + 2.0, 14);

        if (sapka > 0.6 && d.sayac % 4 === 0) par(world, "fireworksSpark", x, y + 2.1, z, 1, 0.1, 0.1, 0.1, 0.01);
    }

    // Selam halkasi: genisleyen ince altin halka
    if (d.halkaBas >= 0)
    {
        var gec = d.t - d.halkaBas;

        if (gec >= 0 && gec <= 14) altinHalka(world, d.halkaX, d.halkaY, d.halkaZ, 0.5 + gec * 0.3, 20);
        else if (gec > 14) d.halkaBas = -1;
    }
}
```
