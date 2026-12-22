# GravitonCrush.js — main() (satır 204)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](main-2.md)

```javascript
        ses(w, "entity.generic.explode", cx, cy, cz, 10, 0.5);
        ses(w, "entity.generic.explode", cx, cy, cz, 10, 0.7);
        ses(w, "entity.lightning.thunder", cx, cy, cz, 10, 0.6);
        parc(w, "hugeexplosion", cx, cy, cz, 1, 0, 0, 0, 0);
        parc(w, "explode", cx, cy + 0.5, cz, 120, YARICAP * 0.5, 0.5, YARICAP * 0.5, 0.3);

        for (var k = 1; k <= 6; k++)
        {
            halka(w, "explode", cx, cy, cz, k * YARICAP / 6, 24, 0.3);
        }

        ez(w, p, cx, cy, cz, YARICAP, HASAR_SON, 2.5);
        komut(p, "effect " + hedef + " minecraft:slowness 5 4 true");

        kazi(w, cx, gy, cz, kayit);
        geriKoy(ctx, kayit);

        d.setNumber("gc_aktif", 0);
        p.send("Graviton Crush: tamamlandi.");
    }

    c.scheduleScript(1, sarj);
}
```
