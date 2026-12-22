# PhantomDesync.js — main() (satır 97)

[← PhantomDesync.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
        if (faz === DONGU_SURE - 1)
        {
            ses(w, "entity.generic.explode", pos.x, pos.y, pos.z, 3, 1.3);
            parc(w, "explode", pos.x, pos.y + 1, pos.z, 30, 1.5, 1, 1.5, 0.3);
            etki(w, p, pos.x, pos.y + 1, pos.z, 4, 8, 1.2);
        }

        n++;

        if (n < TOPLAM)
        {
            ctx.scheduleScript(1, dongu);
        }
        else
        {
            var s2 = p.getPosition();

            ses(w, "entity.generic.explode", s2.x, s2.y, s2.z, 8, 0.6);
            ses(w, "entity.lightning.thunder", s2.x, s2.y, s2.z, 8, 1.2);
            parc(w, "hugeexplosion", s2.x, s2.y + 1, s2.z, 1, 0, 0, 0, 0);

            for (var k = 1; k <= 4; k++)
            {
                for (var j = 0; j < 16; j++)
                {
                    var ac = j * Math.PI / 8;

                    parc(w, "explode", s2.x + Math.cos(ac) * k * 2.5, s2.y + 0.5, s2.z + Math.sin(ac) * k * 2.5, 1, 0, 0, 0, 0);
                    parc(w, "portal", s2.x + Math.cos(ac) * k * 2.5, s2.y + 1, s2.z + Math.sin(ac) * k * 2.5, 6, 0.2, 0.5, 0.2, 0.3);
                }
            }

            etki(w, p, s2.x, s2.y + 1, s2.z, 10, 45, 3.5);
            kur(w, s2.x, s2.y - 1, s2.z, 4, kayit);
            geriKoy(ctx, kayit);

            d.setNumber("pd_aktif", 0);
            p.send("Phantom Desync: yeniden senkronize oldun.");
        }
    }

    c.scheduleScript(1, dongu);
}
```
