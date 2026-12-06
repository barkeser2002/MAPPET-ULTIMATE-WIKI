# dovus.js — hedefBulOyuncu() (satır 935)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefBulOyuncu(c, p, w) {
    var hedef = null;
    try { var o = c.getObject(); if (o && o.isPlayer() && !o.isSame(p)) return o; } catch (e) {}
    var q = pos(p), h = 1.62;
    try { h = N(p.getEyeHeight()); } catch (e2) {}
    var gz = { x: q.x, y: q.y + h, z: q.z }, l = p.getLook(), best = 1e9;
    try {
        var L = w.getEntities(q.x, q.y, q.z, CONFIG.menzil);
        for (var i = 0; i < L.size(); i++) {
            var e = L.get(i);
            if (!e || !e.isPlayer() || e.isSame(p)) continue;
            var ep = pos(e), vx = ep.x - gz.x, vy = ep.y + 1.0 - gz.y, vz = ep.z - gz.z;
            var t = vx * N(l.x) + vy * N(l.y) + vz * N(l.z);
            if (t < 0.4 || t > CONFIG.menzil) continue;
            var px = vx - N(l.x) * t, py = vy - N(l.y) * t, pz = vz - N(l.z) * t;
            var perp = Math.sqrt(px * px + py * py + pz * pz);
            if (perp > 1.6 + t * 0.08) continue;
            var sc = perp + t * 0.02;
            if (sc < best) { best = sc; hedef = e; }
        }
    } catch (e3) {}
    return hedef;
}
```
