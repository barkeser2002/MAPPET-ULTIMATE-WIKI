# bariskeser_skills.js — cast_detonation() (satır 655)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function cast_detonation(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "detonation")) return;
    var w = c.getWorld(), a = aimPoint(p, 50);
    title(p, "§6§lPATLAMA", "§eBOOM!");

    showHead(w, a.x, a.y, a.z, 3.0, 4);
    boom(w, a.x, a.y, a.z, 4.0);
    fx(w, "hugeexplosion", a.x, a.y, a.z, 3, 0.3, 0.3, 0.3, 0.1);
    fx(w, "largeexplode",  a.x, a.y, a.z, 12, 1.5, 1.5, 1.5, 0.05);
    fx(w, "flame",         a.x, a.y, a.z, 40, 1.5, 1.5, 1.5, 0.1);

    var es = enemies(w, a.x, a.y, a.z, 6, p);
    for (var i = 0; i < es.length; i++) {
        var ep = es[i].getPosition();
        var dx = ep.x - a.x, dy = (ep.y + 0.9) - a.y, dz = ep.z - a.z;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
        hurt(es[i], 25, p);
        es[i].addMotion((dx / d) * 1.6, (dy / d) * 1.0 + 0.5, (dz / d) * 1.6);
        es[i].setFallDistance(0);
    }
}
```
