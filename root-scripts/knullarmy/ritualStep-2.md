# knullarmy.js — ritualStep() (satır 508)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ritualStep.md) · [sonraki](ritualStep-3.md)

```javascript
    // yükselen kızıl sütun
    var hgt = Math.min(14, t * 0.35);

    for (var j = 0; j < 3 + QUALITY; j++)
    {
        var py = r.y + Math.random() * hgt;

        ap(c, "largesmoke", r.x + (Math.random() - 0.5) * 0.8, py, r.z + (Math.random() - 0.5) * 0.8, 0, 0.06, 0, 0.02, 1);
        acfx(c, r.x + (Math.random() - 0.5) * 0.6, py, r.z + (Math.random() - 0.5) * 0.6, C_RED);
    }

    // zikzaklı şimşek
    if (t > 8 && t % 5 === 0)
    {
        var lx = r.x, lz = r.z;

        for (var y = r.y + 14; y > r.y; y -= 1.2)
        {
            lx += (Math.random() - 0.5) * 1.2;
            lz += (Math.random() - 0.5) * 1.2;
            acfx(c, lx, y, lz, t % 10 === 0 ? C_WHITE : C_RED);
        }

        asnd(c, "entity.lightning.thunder", r.x, r.y, r.z, 1.5, 0.6);
    }

    if (t % 12 === 0) asnd(c, "entity.wither.ambient", r.x, r.y, r.z, 1.5, 0.5);

    // askerlerin yükselişi
    if (t >= SPAWN_START && r.queue.length > 0)
    {
        var w = me.getWorld();
        var per = r.n >= 20 ? 3 : 2;

        for (var s = 0; s < per && r.queue.length > 0; s++)
        {
            if (!spawnOne(c, w, a, owner, r)) r.queue.shift();
        }
    }

    // bitiş
    if (t >= RITUAL_STEPS && r.queue.length === 0)
    {
        asnd(c, "entity.enderdragon.growl", r.x, r.y, r.z, 3.0, 0.6);
        asnd(c, "entity.wither.spawn", r.x, r.y, r.z, 2.0, 0.6);

        for (var b = 0; b < 40; b++)
        {
            var ba = b / 40 * 6.2832;

            ap(c, "largesmoke", r.x, r.y + 0.3, r.z, Math.cos(ba), 0.05, Math.sin(ba), 0.6, 0);
            ap(c, "witchMagic", r.x, r.y + 0.8, r.z, Math.cos(ba), 0.1, Math.sin(ba), 0.5, 0);
        }
```
