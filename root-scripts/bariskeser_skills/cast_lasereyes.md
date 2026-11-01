# bariskeser_skills.js — cast_lasereyes() (satır 1387)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_lasereyes(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "lasereyes")) return;
    title(p, "§e§lLAZER GÖZLER", "§6yak!");
    var t = 0, DUR = 40;
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        if (t >= DUR) return;
        var ww = ctx.getWorld(), pos = pl.getPosition(), eh = pl.getEyeHeight(), look = pl.getLook();
        var ox = pos.x + look.x * 0.6, oy = pos.y + eh, oz = pos.z + look.z * 0.6;
        showHead(ww, ox, oy, oz, 1.2, 2);
        for (var s = 1; s <= 24; s++) {
            var bxp = ox + look.x * s, byp = oy + look.y * s, bzp = oz + look.z * s;
            fx(ww, "reddust", bxp, byp, bzp, 2, 0.05, 0.05, 0.05, 0);
            if (s % 3 === 0) showHead(ww, bxp, byp, bzp, 0.8, 2);
            var es = enemies(ww, bxp, byp, bzp, 1.6, pl);
            for (var i = 0; i < es.length; i++) {
                hurt(es[i], 3, pl); es[i].setBurning(1);
                var ep = es[i].getPosition();
                fx(ww, "flame", ep.x, ep.y + 1, ep.z, 6, 0.2, 0.2, 0.2, 0.05);
            }
        }
        if (t % 4 === 0) ww.playSound("minecraft:entity.blaze.burn", pos.x, oy, pos.z, 0.7, 0.8);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
