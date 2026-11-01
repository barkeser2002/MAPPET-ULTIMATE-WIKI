# bariskeser_skills.js — nearbyPlayers() (satır 2160)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function nearbyPlayers(c, center, range) {
    var out = [];
    try {
        var all = c.getServer().getAllPlayers();
        var cp = center.getPosition(), dim = center.getDimension();
        for (var i = 0; i < all.size(); i++) {
            var pl = all.get(i);
            if (pl.getDimension() !== dim) continue;
            var pp = pl.getPosition();
            var dx = pp.x - cp.x, dy = pp.y - cp.y, dz = pp.z - cp.z;
            if (dx * dx + dy * dy + dz * dz <= range * range) out.push(pl);
        }
    } catch (e) {}
    return out;
}
```
