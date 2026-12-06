# codemanskilltree.js — bakilanOyuncu() (satır 1971)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function bakilanOyuncu(c, p) {
    try {
        var ray = p.rayTrace(CFG.bakisMesafesi);
        if (ray && ray.isEntity()) {
            var e = ray.getEntity();
            if (e && e.isPlayer() && !e.isSame(p)) return e;
        }
    } catch (e1) {}
    try {
        var pos = p.getPosition(), look = p.getLook(), liste = c.getServer().getAllPlayers();
        var enIyi = null, enIyiDot = 0.55;
        for (var i = 0; i < liste.size(); i++) {
            var ent = liste.get(i);
            if (ent.isSame(p)) continue;
            var ep = ent.getPosition();
            var dx = ep.x - pos.x, dy = (ep.y + 1.0) - (pos.y + 1.6), dz = ep.z - pos.z;
            var d = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (d < 0.2 || d > CFG.bakisMesafesi) continue;
            var dot = (dx * look.x + dy * look.y + dz * look.z) / d;
            if (dot > enIyiDot) { enIyiDot = dot; enIyi = ent; }
        }
        return enIyi;
    } catch (e2) {}
    return null;
}
```
