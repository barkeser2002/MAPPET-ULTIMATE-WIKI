# bariskeser_skills.js — cast_tornado() (satır 801)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_tornado(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "tornado")) return;
    var pos = p.getPosition();
    title(p, "§7§lKASIRGA", "§ffırtına!");
    var cx = pos.x, cz = pos.z, baseY = pos.y, t = 0, DUR = 60;

    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (t >= DUR) return;
        for (var h = 0; h < 6; h++) {
            var yy = baseY + h * 1.1, rr = 1.0 + h * 0.4, aa = t * 0.6 + h * 1.0;
            showHead(ww, cx + Math.cos(aa) * rr, yy, cz + Math.sin(aa) * rr, 1.3, 2);
            fx(ww, "cloud", cx + Math.cos(aa) * rr, yy, cz + Math.sin(aa) * rr, 4, 0.1, 0.1, 0.1, 0.02);
            fx(ww, "smoke", cx + Math.cos(aa) * rr, yy, cz + Math.sin(aa) * rr, 3, 0.1, 0.1, 0.1, 0.02);
        }
        var es = enemies(ww, cx, baseY + 3, cz, 6, caster);
        for (var k = 0; k < es.length; k++) {
            var ep = es[k].getPosition();
            var dx = ep.x - cx, dz = ep.z - cz;
            var d = Math.sqrt(dx * dx + dz * dz) || 0.01;
            var tx = -dz / d, tz = dx / d;
            es[k].addMotion(tx * 0.4 - (dx / d) * 0.1, 0.35, tz * 0.4 - (dz / d) * 0.1);
            es[k].setFallDistance(0);
            if (t % 10 === 0) hurt(es[k], 4, caster);
        }
        if (t % 6 === 0) ww.playSound("minecraft:entity.ghast.shoot", cx, baseY + 2, cz, 0.6, 0.5);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
