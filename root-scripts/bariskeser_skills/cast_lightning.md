# bariskeser_skills.js — cast_lightning() (satır 622)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_lightning(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "lightning")) return;
    var a = aimPoint(p, 60);
    title(p, "§e§lYILDIRIM", "§6çarpış!");

    var topY = a.y + 26, steps = 10;
    for (var sgi = 0; sgi <= steps; sgi++) {
        (function (st) {
            c.scheduleScript(st, function (cc) {
                var ww = cc.getWorld();
                var yy = topY - (topY - a.y) * (st / steps);
                showHead(ww, a.x, yy, a.z, 2.0, 2);
                fx(ww, "endRod",        a.x, yy, a.z, 14, 0.15, 0.15, 0.15, 0.02);
                fx(ww, "reddust",       a.x, yy, a.z, 10, 0.2, 0.5, 0.2, 0);
                fx(ww, "fireworksSpark", a.x, yy, a.z, 10, 0.2, 0.4, 0.2, 0.05);
            });
        })(sgi);
    }
    c.scheduleScript(steps + 1, function (cc) {
        var ww = cc.getWorld(), caster = cc.getPlayer();
        ww.playSound("minecraft:entity.lightning.thunder", a.x, a.y, a.z, 6, 0.8);
        ww.playSound("minecraft:entity.lightning.impact", a.x, a.y, a.z, 4, 1.0);
        boom(ww, a.x, a.y, a.z, 2.5);
        fx(ww, "hugeexplosion", a.x, a.y, a.z, 2, 0, 0, 0, 0);
        var es = enemies(ww, a.x, a.y, a.z, 4.5, caster);
        for (var i = 0; i < es.length; i++) { hurt(es[i], 18, caster); es[i].setBurning(2); }
    });
}
```
