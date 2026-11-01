# bariskeser_skills.js — aimPoint() (satır 450)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function aimPoint(p, dist) {
    var pos = p.getPosition(), look = p.getLook(), eh = p.getEyeHeight();
    var fb = { x: pos.x + look.x * dist, y: pos.y + eh + look.y * dist, z: pos.z + look.z * dist, hit: false };
    try {
        var r = p.rayTrace(dist);
        if (r) {
            var h = r.getHitPosition();
            if (h) return { x: h.x, y: h.y, z: h.z, hit: (r.isBlock && r.isBlock()) ? true : false };
        }
    } catch (e) {}
    return fb;
}
```
