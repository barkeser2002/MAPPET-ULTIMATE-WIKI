# bariskeser_skills.js — cast_mine() (satır 1351)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_mine(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "mine")) return;
    var w = c.getWorld(), pos = p.getPosition();
    var mx = pos.x, my = pos.y + 0.5, mz = pos.z;
    title(p, "§c§lYÜZ MAYINI", "§4tuzak kuruldu");
    w.playSound("minecraft:block.note.bass", mx, my, mz, 1, 0.6);

    var t = 0, LIFE = 200;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        showHead(ww, mx, my, mz, 1.6 + Math.sin(t * 0.3) * 0.2, 2);
        fx(ww, "reddust", mx, my, mz, 3, 0.2, 0.05, 0.2, 0);
        if (t % 10 === 0) fx(ww, "flame", mx, my, mz, 2, 0.1, 0.1, 0.1, 0.01);
        if (enemies(ww, mx, my, mz, 2.5, caster).length > 0) {
            boom(ww, mx, my + 0.5, mz, 4.5);
            var hes = enemies(ww, mx, my, mz, 5, caster);
            for (var i = 0; i < hes.length; i++) {
                var ep = hes[i].getPosition();
                var dx = ep.x - mx, dy = ep.y - my, dz = ep.z - mz, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
                hurt(hes[i], 22, caster);
                hes[i].addMotion((dx / d) * 1.2, 0.7, (dz / d) * 1.2);
                hes[i].setFallDistance(0);
            }
            return;
        }
        t++;
        if (t < LIFE) ctx.scheduleScript(2, loop);
        else fx(ww, "smoke", mx, my, mz, 10, 0.2, 0.2, 0.2, 0.02);
    }
    c.scheduleScript(1, loop);
}
```
