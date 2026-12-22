# spawn.js — hfAdim() (satır 820)

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hfAdim.md)

```javascript
    if (tt % 6 === 0) par(w, "lava", rec.x + rnd(-rec.R, rec.R), rec.y + 0.3, rec.z + rnd(-rec.R, rec.R), 2, 0.2, 0.2, 0.2, 0.0);
    if (tt % 20 === 0) ses(w, "minecraft:block.fire.ambient", rec.x, rec.y, rec.z, 1.0, 0.6);

    // hasar: her yar\u0131m saniye
    if (age >= 6 && age % 10 === 0)
    {
        var ents = liste(w.getEntities(rec.x, rec.y + 1, rec.z, rec.R + 0.5));

        for (var e = 0; e < ents.length; e++)
        {
            var hh = ents[e];

            if (!gecerli(p, hh)) continue;

            var v = hasarVer(p, hh, rec.dmg, ayar, st);

            istat(st, "hs_st_hasar", v);
            yak(hh, 5, ayar);
            efektVer(hh, "slowness", 30, 1);

            var hp = hh.getPosition();

            par(w, "flame", hp.x, hp.y + 1, hp.z, 6, 0.3, 0.5, 0.3, 0.04);
        }
    }

    return true;
}
```
