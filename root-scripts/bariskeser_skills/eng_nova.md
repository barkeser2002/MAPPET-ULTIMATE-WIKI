# bariskeser_skills.js — eng_nova() (satır 2380)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function eng_nova(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, pos = p.getPosition(), cx = pos.x, cy = pos.y + 1, cz = pos.z, gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) c.getWorld().playSound(cf.snd, cx, cy, cz, 4, cf.pitch || 0.7);
    var ticks = cf.ticks || 10, maxR = cf.maxR || 14;
    for (var ring = 0; ring < ticks; ring++) {
        (function (st) {
            c.scheduleScript((cf.charge || 0) + st, function (cc) {
                var ww = cc.getWorld(), R = 1 + (st / ticks) * maxR;
                for (var b = 1; b < 4; b++) {
                    var phi = (b / 4) * Math.PI - Math.PI / 2, rr = R * Math.cos(phi), yy = cy + R * Math.sin(phi);
                    var per = Math.max(4, Math.min(12, Math.floor(rr)));
                    for (var j = 0; j < per; j++) { var aa = (j / per) * Math.PI * 2 + st * 0.3; showHead(ww, cx + Math.cos(aa) * rr, yy, cz + Math.sin(aa) * rr, 1.1, 2); }
                }
                if (cf.p1) fx(ww, cf.p1, cx, cy, cz, 6, R * 0.3, R * 0.3, R * 0.3, 0.02);
                ringDust(ww, cx, cy, cz, R, gw, Math.max(14, Math.round(R * 3)));
                var es = enemies(ww, cx, cy, cz, R + 1, p);
                for (var i = 0; i < es.length; i++) { var ep = es[i].getPosition(); var d = dist3(cx, cy, cz, ep.x, ep.y + 0.9, ep.z); if (Math.abs(d - R) < 2) { hurt(es[i], cf.dmg || 10, p); var dx = ep.x - cx, dz = ep.z - cz, dd = Math.sqrt(dx * dx + dz * dz) || 0.01; es[i].addMotion((dx / dd) * (cf.knock || 1.4), 0.5, (dz / dd) * (cf.knock || 1.4)); es[i].setFallDistance(0); } }
            });
        })(ring);
    }
}
```
