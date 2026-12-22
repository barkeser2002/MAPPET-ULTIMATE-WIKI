# ezo4.js — hedefBul() (satır 107)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefBul(w, p, range) {
    var pos = p.getPosition(), look = p.getLook(), best = null, bestDot = 0.55;
    var ents = w.getEntities(pos.x, pos.y, pos.z, range);
    for (var i = 0; i < ents.size(); i++) {
        var e = ents.get(i);
        if (e.isSame(p) || !e.isLivingBase()) continue;
        var ep = e.getPosition();
        var dx = ep.x - pos.x, dy = ep.y + e.getHeight() / 2 - (pos.y + p.getEyeHeight()), dz = ep.z - pos.z;
        var len = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (len < 0.01 || len > range) continue;
        var dot = (dx / len) * look.x + (dy / len) * look.y + (dz / len) * look.z;
        if (dot > bestDot) { bestDot = dot; best = e; }
    }
    return best;
}
```
