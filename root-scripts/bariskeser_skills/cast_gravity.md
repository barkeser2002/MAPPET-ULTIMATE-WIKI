# bariskeser_skills.js — cast_gravity() (satır 1902)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_gravity(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "gravity")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§9§lYERÇEKİMİ", "§btersine!");
    w.playSound("minecraft:block.portal.trigger", pos.x, pos.y, pos.z, 2, 1.4);

    var es = enemies(w, pos.x, pos.y + 1, pos.z, 8, p), t = 0, DUR = 60;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        for (var i = 0; i < es.length; i++) {
            var e = es[i]; if (!e) continue;
            var ep; try { ep = e.getPosition(); } catch (er) { continue; }
            e.setMotion((Math.random() - 0.5) * 0.05, 0.12, (Math.random() - 0.5) * 0.05);
            e.setFallDistance(0);
            showHead(ww, ep.x, ep.y + e.getHeight() + 0.3, ep.z, 1.1, 2);
            fx(ww, "endRod", ep.x, ep.y + 1, ep.z, 4, 0.3, 0.5, 0.3, 0.02);
            if (t % 15 === 0) hurt(e, 3, caster);
        }
        t++;
        if (t >= DUR) {
            for (var j = 0; j < es.length; j++) { try { es[j].addMotion(0, -0.2, 0); } catch (er) {} }
            ww.playSound("minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 1.5, 0.8);
            return;
        }
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
