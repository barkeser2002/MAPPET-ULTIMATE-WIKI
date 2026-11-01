# bariskeser_skills.js — cast_avatarrain() (satır 1832)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_avatarrain(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "avatarrain")) return;
    var w = c.getWorld(), a = aimPoint(p, 50);
    title(p, "§5§lAVATAR YAĞMURU", "§dgökten Barış!");
    w.playSound("minecraft:entity.wither.spawn", a.x, a.y, a.z, 2, 0.5);

    var N = 6, steps = 12;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ox = a.x + (Math.random() - 0.5) * 10, oz = a.z + (Math.random() - 0.5) * 10;
            var topY = a.y + 24 + Math.random() * 4, delay = idx * 5, yaw = Math.random() * 360;
            for (var sgi = 0; sgi <= steps; sgi++) {
                (function (st) {
                    c.scheduleScript(delay + st, function (cc) {
                        var ww = cc.getWorld(), yy = topY - (topY - a.y) * (st / steps);
                        showAvatar(ww, ox, yy, oz, yaw, 2);
                        fx(ww, "largesmoke", ox, yy, oz, 6, 0.3, 0.3, 0.3, 0.02);
                        fx(ww, "flame", ox, yy, oz, 5, 0.2, 0.2, 0.2, 0.02);
                    });
                })(sgi);
            }
            c.scheduleScript(delay + steps + 1, function (cc) {
                var ww = cc.getWorld(), caster = cc.getPlayer();
                boom(ww, ox, a.y, oz, 3.5);
                var es = enemies(ww, ox, a.y, oz, 4, caster);
                for (var i = 0; i < es.length; i++) { hurt(es[i], 16, caster); es[i].setFallDistance(0); }
            });
        })(m);
    }
}
```
