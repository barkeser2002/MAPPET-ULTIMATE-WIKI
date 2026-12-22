# SystemPurge.js — main() (satır 97)

[← SystemPurge.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
                parc(w, "endRod", cx + Math.cos(a) * k * 3, cy, cz + Math.sin(a) * k * 3, 1, 0, 0.2, 0, 0.05);
            }
        }

        p.send("System Purge: tum guclendirmeler silindi.");
        ctx.scheduleScript(10, function (c2) { yaz(c2, 0); });
    }

    function yaz(ctx, i)
    {
        var a = Math.random() * Math.PI * 2, r = Math.random() * (YARICAP - 6);
        var x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;

        ses(w, "entity.generic.explode", x, cy, z, 5, 0.7 + Math.random() * 0.4);
        parc(w, "hugeexplosion", x, cy, z, 1, 0, 0, 0, 0);
        parc(w, "explode", x, cy, z, 40, 2, 1.5, 2, 0.3);
        parc(w, "reddust", x, cy + 1, z, 20, 2, 2, 2, 0);

        etki(w, p, x, cy, z, 6, 20, 1.8);
        komut(p, "effect " + hedef + " clear");
        kur(w, x, cy - 1, z, 3, kayit);

        if (i + 1 < KIRILMA_SAYISI)
        {
            ctx.scheduleScript(5, function (c2) { yaz(c2, i + 1); });
        }
        else
        {
            ctx.scheduleScript(10, bitis);
        }
    }

    function bitis(ctx)
    {
        ses(w, "entity.generic.explode", cx, cy, cz, 10, 0.5);
        ses(w, "entity.enderdragon.growl", cx, cy, cz, 8, 0.6);
        parc(w, "hugeexplosion", cx, cy, cz, 1, 0, 0, 0, 0);

        for (var k = 1; k <= 8; k++)
        {
            for (var j = 0; j < 24; j++)
            {
                var a = j * Math.PI / 12;

                parc(w, "explode", cx + Math.cos(a) * k * 3, cy, cz + Math.sin(a) * k * 3, 1, 0, 0, 0, 0);
            }
        }

        etki(w, p, cx, cy, cz, YARICAP, 35, 3);
        komut(p, "effect " + hedef + " clear");
        kur(w, cx, cy - 1, cz, 5, kayit);
        geriKoy(ctx, kayit);
```
