# bariskeser_skills.js — cast_minefield() (satır 1935)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_minefield(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "minefield")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§c§lMAYIN TARLASI", "§4etrafın mayınlı");
    w.playSound("minecraft:block.note.bass", pos.x, pos.y, pos.z, 1, 0.5);

    var M = 6;
    for (var m = 0; m < M; m++) {
        (function (idx) {
            var a = (idx / M) * Math.PI * 2;
            var mx = pos.x + Math.cos(a) * 4, my = pos.y + 0.5, mz = pos.z + Math.sin(a) * 4;
            var t = 0, LIFE = 200;
            function loop(ctx) {
                var ww = ctx.getWorld(), caster = ctx.getPlayer();
                showHead(ww, mx, my, mz, 1.3 + Math.sin(t * 0.3) * 0.15, 2);
                fx(ww, "reddust", mx, my, mz, 2, 0.15, 0.05, 0.15, 0);
                if (enemies(ww, mx, my, mz, 2.2, caster).length > 0) {
                    boom(ww, mx, my + 0.5, mz, 3.5);
                    var hes = enemies(ww, mx, my, mz, 4, caster);
                    for (var i = 0; i < hes.length; i++) {
                        var ep = hes[i].getPosition();
                        var dx = ep.x - mx, dz = ep.z - mz, d = Math.sqrt(dx * dx + dz * dz) || 0.01;
                        hurt(hes[i], 16, caster);
                        hes[i].addMotion((dx / d) * 1.0, 0.6, (dz / d) * 1.0);
                        hes[i].setFallDistance(0);
                    }
                    return;
                }
                t++;
                if (t < LIFE) ctx.scheduleScript(2, loop);
            }
            c.scheduleScript(idx * 2 + 1, loop);
        })(m);
    }
}
```
