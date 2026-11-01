# bariskeser_skills.js — eng_repel() (satır 2500)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function eng_repel(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition(), cx = pos.x, cy = pos.y + 1, cz = pos.z, gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, cx, cy, cz, 2, 1.2);
    var es = enemies(w, cx, cy, cz, cf.radius || 8, p);
    for (var i = 0; i < es.length; i++) {
        var ep = es[i].getPosition();
        var dx = ep.x - cx, dy = (ep.y + 0.5) - cy, dz = ep.z - cz, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
        es[i].addMotion((dx / d) * (cf.force || 2.2), (dy / d) * 0.4 + (cf.up || 0.6), (dz / d) * (cf.force || 2.2));
        es[i].setFallDistance(0); hurt(es[i], cf.dmg || 8, p);
    }
    for (var s = 0; s < 6; s++) {
        (function (st) {
            c.scheduleScript(st, function (cc) {
                var ww = cc.getWorld(), r = 1 + st * 1.3;
                for (var j = 0; j < 10; j++) { var aa = (j / 10) * Math.PI * 2; showHead(ww, cx + Math.cos(aa) * r, cy, cz + Math.sin(aa) * r, 1.3, 2); }
                ringDust(ww, cx, cy, cz, r, gw, 18);
            });
        })(s);
    }
}
```
