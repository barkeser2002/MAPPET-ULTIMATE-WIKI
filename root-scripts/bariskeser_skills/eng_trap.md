# bariskeser_skills.js — eng_trap() (satır 2650)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function eng_trap(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition();
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, pos.x, pos.y, pos.z, 1, 0.5);
    var M = cf.count || 1, ringR = cf.ringR || 0;
    for (var m = 0; m < M; m++) {
        (function (idx) {
            var ang = (M > 1) ? (idx / M) * Math.PI * 2 : 0;
            var mx = pos.x + Math.cos(ang) * ringR, my = pos.y + 0.5, mz = pos.z + Math.sin(ang) * ringR;
            var t = 0, LIFE = 200;
            function loop(ctx) {
                var ww = ctx.getWorld(), caster = ctx.getPlayer();
                showHead(ww, mx, my, mz, 1.3 + Math.sin(t * 0.3) * 0.15, 2);
                fx(ww, "reddust", mx, my, mz, 2, 0.15, 0.05, 0.15, 0);
                if (enemies(ww, mx, my, mz, cf.trigR || 2.2, caster).length > 0) {
                    boom(ww, mx, my + 0.5, mz, cf.boomR || 4);
                    var hes = enemies(ww, mx, my, mz, (cf.boomR || 4) + 1, caster);
                    for (var i = 0; i < hes.length; i++) { var ep = hes[i].getPosition(); var dx = ep.x - mx, dz = ep.z - mz, d = Math.sqrt(dx * dx + dz * dz) || 0.01; hurt(hes[i], cf.dmg || 20, caster); hes[i].addMotion((dx / d) * 1.1, 0.7, (dz / d) * 1.1); hes[i].setFallDistance(0); }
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
