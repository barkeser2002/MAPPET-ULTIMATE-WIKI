# bariskeser_skills.js — cast_slam() (satır 883)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_slam(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "slam")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§9§lÇEKİM TOKADI", "§bçekiliyor...");
    w.playSound("minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 2, 0.6);

    var es = enemies(w, pos.x, pos.y + 1, pos.z, 9, p), t = 0;
    function pull(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer(), cp = caster.getPosition();
        if (t >= 12) {
            ww.playSound("minecraft:entity.generic.explode", cp.x, cp.y, cp.z, 3, 0.6);
            for (var i = 0; i < es.length; i++) {
                var e = es[i]; if (!e) continue;
                var ep; try { ep = e.getPosition(); } catch (er) { continue; }
                e.setMotion(0, -3.0, 0); e.setFallDistance(0);
                hurt(e, 16, caster);
                boom(ww, ep.x, ep.y, ep.z, 2.0);
            }
            return;
        }
        for (var k = 0; k < es.length; k++) {
            var e2 = es[k]; if (!e2) continue;
            var ep2; try { ep2 = e2.getPosition(); } catch (er) { continue; }
            var dx = cp.x - ep2.x, dy = (cp.y + 1) - ep2.y, dz = cp.z - ep2.z;
            var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
            e2.addMotion((dx / d) * 0.5, (dy / d) * 0.5 + 0.1, (dz / d) * 0.5);
            e2.setFallDistance(0);
            showHead(ww, ep2.x, ep2.y + e2.getHeight() + 0.3, ep2.z, 1.1, 2);
            fx(ww, "portal", ep2.x, ep2.y + 1, ep2.z, 5, 0.2, 0.2, 0.2, 0.05);
        }
        t++; ctx.scheduleScript(1, pull);
    }
    c.scheduleScript(1, pull);
}
```
