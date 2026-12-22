# SyntaxCollapse.js — main() (satır 95)

[← SyntaxCollapse.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
            var bx = cx + (Math.random() - 0.5) * YARICAP * 1.6;
            var bz = cz + (Math.random() - 0.5) * YARICAP * 1.6;

            kur(w, bx, cy - 1, bz, 3, kayit);
            parc(w, "explode", bx, cy, bz, 30, 1.5, 1, 1.5, 0.3);
            ses(w, "entity.generic.explode", bx, cy, bz, 3, 0.8);
        }

        if (n < SURE)
        {
            ctx.scheduleScript(1, dongu);
        }
        else
        {
            ses(w, "entity.generic.explode", cx, cy, cz, 10, 0.5);
            ses(w, "entity.lightning.thunder", cx, cy, cz, 10, 0.8);
            parc(w, "hugeexplosion", cx, cy, cz, 1, 0, 0, 0, 0);

            for (var k = 1; k <= 6; k++)
            {
                for (var j = 0; j < 20; j++)
                {
                    var aa = j * Math.PI / 10;

                    parc(w, "explode", cx + Math.cos(aa) * k * 3, cy, cz + Math.sin(aa) * k * 3, 1, 0, 0, 0, 0);
                }
            }

            kaos(w, p, cx, cy, cz, 35, 3);
            kur(w, cx, cy - 1, cz, 6, kayit);
            geriKoy(ctx, kayit);

            d.setNumber("sc_aktif", 0);
            p.send("Syntax Collapse tamamlandi.");
        }
    }

    c.scheduleScript(1, dongu);
}
```
