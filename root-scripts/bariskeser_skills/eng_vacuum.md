# bariskeser_skills.js — eng_vacuum() (satır 2468)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function eng_vacuum(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), a = aimPoint(p, cf.range || 40), gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, a.x, a.y, a.z, 3, 0.3);
    var t = 0, DUR = cf.dur || 70, R = cf.radius || 10;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (t >= DUR) {
            boom(ww, a.x, a.y, a.z, cf.boomR || 5, gw);
            var fes = enemies(ww, a.x, a.y, a.z, 6, caster);
            for (var i = 0; i < fes.length; i++) hurt(fes[i], cf.dmg || 20, caster);
            return;
        }
        var pulse = 1.5 + Math.sin(t * 0.4) * 0.5;
        showHead(ww, a.x, a.y, a.z, pulse * 2.0, 2);
        fx(ww, "dragonbreath", a.x, a.y, a.z, 30, 1.2, 1.2, 1.2, 0.04);
        fx(ww, "portal", a.x, a.y, a.z, 12, 1, 1, 1, 0.05);
        dust(ww, a.x, a.y, a.z, gw, 12, 1.2);
        var es = enemies(ww, a.x, a.y, a.z, R, caster);
        for (var k = 0; k < es.length; k++) {
            var ep = es[k].getPosition();
            var dx = a.x - ep.x, dy = a.y - (ep.y + 0.9), dz = a.z - ep.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
            if (d < 1.6) hurt(es[k], cf.dmg2 || 8, caster);
            else { var f = (cf.pull || 0.55) * (1 - d / R); es[k].addMotion((dx / d) * f, (dy / d) * f + 0.04, (dz / d) * f); es[k].setFallDistance(0); }
        }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
