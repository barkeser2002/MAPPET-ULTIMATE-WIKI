# ceo_poster.js — openEvet() (satır 402)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](openEvet.md)

```javascript
    // 2) poster ziplayarak buyur
    function zoom(ctx, f)
    {
        var pl = ctx.getServer().getPlayer(name);
        if (!pl) return;
        var uc = pl.getUIContext();
        if (!uc) return;

        for (var i = 0; i < ZOOM.length; i++)
        {
            var z = uc.get("z" + i);
            if (z) z.visible(i === f);
        }
        if (f === 0) ses(pl, "minecraft:entity.chicken.egg", 1.0, 0.6);
        if (f === 4) ses(pl, "minecraft:entity.slime.jump", 1.0, 0.8);

        if (f < ZOOM.length - 1)
        {
            uc.sendToPlayer();
            ctx.scheduleScript(2, function (c3) { zoom(c3, f + 1); });
            return;
        }

        var k = uc.get("kapat"); if (k) k.visible(true);
        var y = uc.get("yazi"); if (y) y.label("§6§l★ ATHENA CEO ★");
        uc.sendToPlayer();
        kutla(ctx, pl);
    }

    c.scheduleScript(2, davul);
}
```
