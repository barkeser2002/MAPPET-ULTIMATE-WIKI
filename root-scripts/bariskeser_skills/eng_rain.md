# bariskeser_skills.js — eng_rain() (satır 2437)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function eng_rain(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), a = aimPoint(p, cf.range || 50), gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, a.x, a.y, a.z, 2, 0.6);
    var N = cf.count || 8, steps = 12, spread = cf.spread || 10;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ox = a.x + (Math.random() - 0.5) * spread, oz = a.z + (Math.random() - 0.5) * spread;
            var topY = a.y + 22 + Math.random() * 4, delay = idx * 4, yaw = Math.random() * 360;
            for (var sgi = 0; sgi <= steps; sgi++) {
                (function (st) {
                    c.scheduleScript(delay + st, function (cc) {
                        var ww = cc.getWorld(), yy = topY - (topY - a.y) * (st / steps);
                        if (cf.useAvatar) showAvatar(ww, ox, yy, oz, yaw, 2); else showHead(ww, ox, yy, oz, 2.2, 2);
                        fx(ww, "flame", ox, yy, oz, 6, 0.2, 0.2, 0.2, 0.02);
                        fx(ww, "largesmoke", ox, yy, oz, 5, 0.2, 0.2, 0.2, 0.02);
                    });
                })(sgi);
            }
            c.scheduleScript(delay + steps + 1, function (cc) {
                var ww = cc.getWorld(), caster = cc.getPlayer();
                boom(ww, ox, a.y, oz, cf.boomR || 3, gw);
                var es = enemies(ww, ox, a.y, oz, cf.perR || 3.5, caster);
                for (var i = 0; i < es.length; i++) { hurt(es[i], cf.dmg || 14, caster); es[i].setFallDistance(0); }
            });
        })(m);
    }
}
```
