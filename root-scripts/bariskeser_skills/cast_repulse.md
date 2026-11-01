# bariskeser_skills.js — cast_repulse() (satır 766)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_repulse(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "repulse")) return;
    var w = c.getWorld(), pos = p.getPosition();
    var cx = pos.x, cy = pos.y + 1, cz = pos.z;
    title(p, "§f§lİTİŞ", "§7geri!");
    w.playSound("minecraft:entity.generic.explode", cx, cy, cz, 2, 1.4);
    w.playSound("minecraft:entity.player.attack.sweep", cx, cy, cz, 2, 0.8);

    var es = enemies(w, cx, cy, cz, 8, p);
    for (var i = 0; i < es.length; i++) {
        var ep = es[i].getPosition();
        var dx = ep.x - cx, dy = (ep.y + 0.5) - cy, dz = ep.z - cz;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
        es[i].addMotion((dx / d) * 2.2, (dy / d) * 0.4 + 0.6, (dz / d) * 2.2);
        es[i].setFallDistance(0);
        hurt(es[i], 8, p);
    }
    for (var sgi = 0; sgi < 6; sgi++) {
        (function (st) {
            c.scheduleScript(st, function (cc) {
                var ww = cc.getWorld(), r = 1 + st * 1.3;
                for (var j = 0; j < 10; j++) {
                    var aa = (j / 10) * Math.PI * 2;
                    showHead(ww, cx + Math.cos(aa) * r, cy, cz + Math.sin(aa) * r, 1.4, 2);
                    fx(ww, "cloud", cx + Math.cos(aa) * r, cy, cz + Math.sin(aa) * r, 3, 0.1, 0.1, 0.1, 0.02);
                }
            });
        })(sgi);
    }
}
```
