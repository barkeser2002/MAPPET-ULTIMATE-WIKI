# KaranlikKollar.js — kolEgrisiCiz() (satır 231)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](kolEgrisiCiz.md) · [sonraki](kolEgrisiCiz-3.md)

```javascript
        // 3) Orta çekirdek + rastgele iç dolgu
        karaToz(world, e.x, e.y, e.z);

        if (i % 2 === 0)
        {
            var ad = Math.random() * 6.2832, ar = Math.random() * rr * 0.7;
            var cd = Math.cos(ad) * ar, sd = Math.sin(ad) * ar;

            karaToz(world, e.x + e.ax * cd + e.bx * sd, e.y + e.ay * cd + e.by * sd, e.z + e.az * cd + e.bz * sd);
        }
    }

    // 4) Dikenli mekanik eklem halkaları
    for (var j = 1; j <= KOL_EKLEM; j++)
    {
        var te = j / (KOL_EKLEM + 1);
        var ej = egriAl(te, px, py, pz);
        var re = kolYaricap(te) * 1.3;

        for (var q = 0; q < 8; q++)
        {
            var aq = q * 0.7854 + adim * 0.12;
            var cq = Math.cos(aq) * re, sq = Math.sin(aq) * re;

            karaToz(world, ej.x + ej.ax * cq + ej.bx * sq, ej.y + ej.ay * cq + ej.by * sq, ej.z + ej.az * cq + ej.bz * sq);
        }

        // 3 diken (halkadan dışa doğru uzanır)
        for (var d = 0; d < 3; d++)
        {
            var dd = d * 2.0944 + adim * 0.12 + 0.5;

            for (var m = 1; m <= 2; m++)
            {
                var rm = re * (1 + 0.6 * m);
                var cm = Math.cos(dd) * rm, sm = Math.sin(dd) * rm;

                karaToz(world, ej.x + ej.ax * cm + ej.bx * sm - ej.tx * 0.06 * m, ej.y + ej.ay * cm + ej.by * sm - ej.ty * 0.06 * m, ej.z + ej.az * cm + ej.bz * sm - ej.tz * 0.06 * m);
            }
        }
    }

    // 5) El: avuç + nefes alır gibi açılıp kapanan pençe parmakları
    var el = egriAl(1, px, py, pz);
```
