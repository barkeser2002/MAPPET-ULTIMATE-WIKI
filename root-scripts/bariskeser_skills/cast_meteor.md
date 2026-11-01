# bariskeser_skills.js — cast_meteor() (satır 681)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_meteor(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "meteor")) return;
    var w = c.getWorld(), a = aimPoint(p, 50);
    title(p, "§c§lKAFA YAĞMURU", "§4gökten!");
    w.playSound("minecraft:entity.wither.spawn", a.x, a.y, a.z, 2, 0.6);

    var N = 8, steps = 12;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ox = a.x + (Math.random() - 0.5) * 10;
            var oz = a.z + (Math.random() - 0.5) * 10;
            var topY = a.y + 22 + Math.random() * 4;
            var delay = idx * 4;
            for (var sgi = 0; sgi <= steps; sgi++) {
                (function (st) {
                    c.scheduleScript(delay + st, function (cc) {
                        var ww = cc.getWorld();
                        var yy = topY - (topY - a.y) * (st / steps);
                        showHead(ww, ox, yy, oz, 2.2, 2);
                        fx(ww, "flame",     ox, yy, oz, 8, 0.2, 0.2, 0.2, 0.02);
                        fx(ww, "largesmoke", ox, yy, oz, 6, 0.2, 0.2, 0.2, 0.02);
                    });
                })(sgi);
            }
            c.scheduleScript(delay + steps + 1, function (cc) {
                var ww = cc.getWorld(), caster = cc.getPlayer();
                boom(ww, ox, a.y, oz, 3.0);
                var es = enemies(ww, ox, a.y, oz, 3.5, caster);
                for (var i = 0; i < es.length; i++) { hurt(es[i], 14, caster); es[i].setFallDistance(0); }
            });
        })(m);
    }
}
```
