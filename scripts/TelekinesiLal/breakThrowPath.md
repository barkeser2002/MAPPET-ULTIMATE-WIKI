# TelekinesiLal.js — breakThrowPath() (satır 374)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function breakThrowPath(w, s, sx, sy, sz, ex, ey, ez) {
    if (!isFiniteNumber(sx) || !isFiniteNumber(sy) || !isFiniteNumber(sz)) {
        sx = ex;
        sy = ey;
        sz = ez;
    }

    var dx = ex - sx;
    var dy = ey - sy;
    var dz = ez - sz;
    var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var steps = Math.max(1, Math.ceil(dist / 0.85));
    var budget = THROW_BREAKS_PER_TICK;

    for (var i = 1; i <= steps && budget > 0; i++) {
        var t = i / steps;
        budget -= breakBodyBlocks(w, s, sx + dx * t, sy + dy * t, sz + dz * t, budget);
    }
}
```
