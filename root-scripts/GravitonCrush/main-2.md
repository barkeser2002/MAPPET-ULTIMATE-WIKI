# GravitonCrush.js — main() (satır 204)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
        ses(w, "entity.generic.explode", cx, cy, cz, 6, 0.5 + i * 0.1);
        ses(w, "block.anvil.land", cx, cy, cz, 5, 0.4);
        parc(w, "explode", cx, cy + 0.3, cz, 40, YARICAP * 0.4, 0.2, YARICAP * 0.4, 0.1);

        for (var k = 1; k <= 4; k++)
        {
            halka(w, "largesmoke", cx, cy, cz, k * YARICAP / 4, 28, 0.2);
        }

        komut(p, "effect " + hedef + " minecraft:slowness 3 7 true");
        komut(p, "effect " + hedef + " minecraft:jump_boost 3 128 true");
        komut(p, "effect " + hedef + " minecraft:weakness 4 2 true");

        ez(w, p, cx, cy, cz, YARICAP, HASAR_DALGA, EZME_HIZI);

        if (i + 1 < DALGA_SAYISI)
        {
            baski(ctx, DALGA_ARALIK, function (c2) { dalga(c2, i + 1); });
        }
        else
        {
            baski(ctx, DALGA_ARALIK, cokus);
        }
    }

    // Dalgalar arasinda bekleme sirasinda surekli asagi baski
    function baski(ctx, sure, sonra)
    {
        var s = 0;

        function adim(c2)
        {
            if (d.getNumber("gc_aktif") !== 1) { return; }

            s += 2;
            mihla(w, p, cx, cy, cz, YARICAP);
            parc(w, "smoke", cx, cy + 1, cz, 10, YARICAP * 0.4, 0.4, YARICAP * 0.4, 0.01);

            if (s < sure) { c2.scheduleScript(2, adim); }
            else { sonra(c2); }
        }

        ctx.scheduleScript(2, adim);
    }

    // 3) Ani basinc cokusu: dev patlama, cukur, agir hasar
    function cokus(ctx)
    {
        if (d.getNumber("gc_aktif") !== 1) { return; }
```
