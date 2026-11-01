# bariskeser_skills.js — eng_burst() (satır 2329)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function eng_burst(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), gw = glowOf(sk);
    etitle(p, sk);
    var a;
    if (cf.range > 0) a = aimPoint(p, cf.range);
    else { var pp = p.getPosition(); a = { x: pp.x, y: pp.y + 1, z: pp.z }; }
    if (cf.snd) w.playSound(cf.snd, a.x, a.y, a.z, 2, cf.pitch || 1.0);
    showHead(w, a.x, a.y, a.z, cf.scale || 3, 4);
    boom(w, a.x, a.y, a.z, cf.boomR || 4, gw);
    dust(w, a.x, a.y, a.z, gw, 24, (cf.radius || 6) * 0.5);
    if (cf.p1) fx(w, cf.p1, a.x, a.y, a.z, 30, 1.2, 1.2, 1.2, 0.06);
    var es = enemies(w, a.x, a.y, a.z, cf.radius || 6, p);
    for (var i = 0; i < es.length; i++) {
        var ep = es[i].getPosition();
        var dx = ep.x - a.x, dy = (ep.y + 0.9) - a.y, dz = ep.z - a.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
        hurt(es[i], cf.dmg || 22, p);
        es[i].addMotion((dx / d) * (cf.knock || 1.4), (dy / d) * 0.6 + (cf.up || 0.4), (dz / d) * (cf.knock || 1.4));
        es[i].setFallDistance(0);
    }
}
```
