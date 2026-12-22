# sonsuzlukeldiveni.js — tasEfekti() (satır 647)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// her ta\u015f\u0131n kendine \u00f6zg\u00fc efekti
function tasEfekti(i, w, pos, tt, g)
{
    var x = pos.x, y = pos.y, z = pos.z, a, k;

    if (i === 0)
    {
        // zihin: bas cevresinde donen altin yazilar
        if (tt % 4 === 0) par(w, "enchantmenttable", x, y + 2.0, z, 10, 0.6, 0.3, 0.6, 0.8);
    }
    else if (i === 1)
    {
        // zaman: dikey yesil saat kadrani + donen yelkovan
        a = tt * 0.25;

        for (k = 0; k < 12; k++) toz(w, x + Math.cos(k * Math.PI / 6) * 1.9, y + 1.2 + Math.sin(k * Math.PI / 6) * 1.9, z, TASLAR[1].c);
        for (k = 1; k <= 6; k++) toz(w, x + Math.cos(a) * k * 0.3, y + 1.2 + Math.sin(a) * k * 0.3, z, [0.8, 1.0, 0.8]);
    }
    else if (i === 2)
    {
        // uzay: mavi portal girdabi
        par(w, "portal", x, y + 1.0, z, 8, 1.6, 1.0, 1.6, 1.0);
    }
    else if (i === 3)
    {
        // gerceklik: kirmizi kivilcimlar ve yer alevleri
        for (k = 0; k < 4; k++) toz(w, x + rnd(-2, 2), y + rnd(0, 2.5), z + rnd(-2, 2), [1.0, rnd(0.05, 0.25), 0.15]);

        if (tt % 8 === 0) par(w, "flame", x + rnd(-2, 2), y + 0.2, z + rnd(-2, 2), 4, 0.2, 0.1, 0.2, 0.05);
    }
    else if (i === 4)
    {
        // guc: mor yildirim cubuklari
        if (tt % 10 === 0)
        {
            var bx = x + rnd(-2.5, 2.5), bz = z + rnd(-2.5, 2.5);

            for (k = 0; k < 14; k++) toz(w, bx + rnd(-0.25, 0.25), y + 7 - k * 0.5, bz + rnd(-0.25, 0.25), k % 2 ? [1.0, 1.0, 1.0] : TASLAR[4].c);

            ses(w, "minecraft:entity.lightning.thunder", bx, y, bz, 0.25, 1.8);
        }
    }
    else
    {
        // ruh: yukselen turuncu ruhlar
        for (k = 0; k < 3; k++) par(w, "flame", x + rnd(-1.2, 1.2), y + 0.2, z + rnd(-1.2, 1.2), 1, 0.0, 0.5, 0.0, 0.08);

        if (tt % 6 === 0) par(w, "smoke", x, y + 1, z, 3, 0.8, 0.5, 0.8, 0.02);
    }
}
```
