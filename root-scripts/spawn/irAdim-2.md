# spawn.js — irAdim() (satır 892)

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](irAdim.md) · [sonraki](irAdim-3.md)

```javascript
    for (i = 0; i <= n; i++)
    {
        var f = i / n;
        var cx = ox + dx * f, cy = oy + dy * f, cz = oz + dz * f;
        var a = f * 40 + tt * 0.9;

        toz(w, cx, cy, cz, BEYAZ);
        toz(w, cx + (t1[0] * Math.cos(a) + t2[0] * Math.sin(a)) * genislik, cy + (t1[1] * Math.cos(a) + t2[1] * Math.sin(a)) * genislik, cz + (t1[2] * Math.cos(a) + t2[2] * Math.sin(a)) * genislik, YESIL);
        toz(w, cx + (t1[0] * Math.cos(a + 3.14) + t2[0] * Math.sin(a + 3.14)) * genislik * 1.6, cy + (t1[1] * Math.cos(a + 3.14) + t2[1] * Math.sin(a + 3.14)) * genislik * 1.6, cz + (t1[2] * Math.cos(a + 3.14) + t2[2] * Math.sin(a + 3.14)) * genislik * 1.6, i % 2 ? KOYUYESIL : KARA);

        if (ayar.fx >= 2 && i % 6 === 0) toz(w, cx + rnd(-0.4, 0.4), cy + rnd(-0.4, 0.4), cz + rnd(-0.4, 0.4), SARI);
    }

    // namlu ve isabet patlamas\u0131
    par(w, "flame", ox, oy, oz, 3, 0.1, 0.1, 0.1, 0.03);
    par(w, "explode", bx, by, bz, 1, 0, 0, 0, 0.0);
    par(w, "flame", bx, by, bz, 8, 0.4, 0.4, 0.4, 0.08);

    if (tt % 6 === 0) ses(w, "minecraft:block.beacon.ambient", ox, oy, oz, 0.8, 1.5);

    // kanalize: kendini yava\u015flat\u0131r
    if (tt % 10 === 0) efektVer(p, "slowness", 30, 3);

    // hasar: her 4 tick (\u0131\u015f\u0131n boyunca delerek)
    if (age % 4 === 0)
    {
        var vurulan = {};
        var pt = Math.max(1, Math.floor(D / 1.0));

        for (var q = 1; q <= pt; q++)
        {
            var fq = q / pt;
            var ents = liste(w.getEntities(ox + dx * fq, oy + dy * fq, oz + dz * fq, 1.2));

            for (var e = 0; e < ents.length; e++)
            {
                var h = ents[e];

                if (!gecerli(p, h)) continue;
```
