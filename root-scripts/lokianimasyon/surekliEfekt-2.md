# lokianimasyon.js — surekliEfekt() (satır 1109)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](surekliEfekt.md) · [sonraki](surekliEfekt-3.md)

```javascript
        if (d.sayac % 10 === 0) par(world, "fireworksSpark", x + (Math.random() - 0.5) * 0.8, y + 0.2, z + (Math.random() - 0.5) * 0.8, 1, 0, 0.05, 0, 0.01);
    }
    else if (durum === "kosu")
    {
        if (d.sayac % 4 === 0) par(world, "happyVillager", x, y + 0.1, z, 1, 0.2, 0.02, 0.2, 0.01);
    }
    else if (durum === "ucus")
    {
        if (d.sayac % 3 === 0) par(world, "happyVillager", x, y + 0.8, z, 1, 0.25, 0.25, 0.25, 0.03);
    }
    else if (durum === "bekle")
    {
        // arada bir el jestinde sihir k\u0131v\u0131lc\u0131m\u0131
        var j = darbe(d.t * 0.019, 10);

        if (j > 0.6 && d.sayac % 3 === 0)
        {
            var yw = Number(p.getYaw()) * 3.14159 / 180;

            par(world, "happyVillager", x - Math.sin(yw) * 0.5 + Math.cos(yw) * 0.4, y + 1.1, z + Math.cos(yw) * 0.5 + Math.sin(yw) * 0.4, 2, 0.1, 0.1, 0.1, 0.02);
        }
    }

    // Sihirli ini\u015f halkas\u0131: geni\u015fleyen ye\u015fil-alt\u0131n halka
    if (d.halkaBas >= 0)
    {
        var gec = d.t - d.halkaBas;

        if (gec >= 0 && gec <= 16) sihirHalkasi(world, d.halkaX, d.halkaY, d.halkaZ, 0.6 + gec * 0.45, 26);
        else if (gec > 16) d.halkaBas = -1;
    }

    // Sahte kopya yank\u0131lar\u0131 (sadece g\u00f6rsel): ye\u015fil \u0131\u015f\u0131kl\u0131 s\u00fctunlar
    for (var i = 0; i < d.kopyalar.length; i++)
    {
        var k = d.kopyalar[i];

        if (k.yapildi && !k.bitti)
        {
            var yas = d.t - k.t;

            if (yas > KOPYA_OMUR) { k.bitti = true; continue; }

            var f = 1 - yas / KOPYA_OMUR;
```
