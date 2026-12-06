# npcherobrinewhitegoku.js — aimBoxDistance() (satır 319)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function aimBoxDistance(start, look, box, reach) {
    var near = 0;
    var far = reach;
    var axes = ["x", "y", "z"];
    var mins = [Number(box.minX) - 0.18, Number(box.minY), Number(box.minZ) - 0.18];
    var maxs = [Number(box.maxX) + 0.18, Number(box.maxY), Number(box.maxZ) + 0.18];

    for (var i = 0; i < 3; i++) {
        var origin = start[axes[i]];
        var direction = look[axes[i]];
        if (Math.abs(direction) < 0.00001) {
            if (origin < mins[i] || origin > maxs[i]) return null;
            continue;
        }

        var a = (mins[i] - origin) / direction;
        var b = (maxs[i] - origin) / direction;
        near = Math.max(near, Math.min(a, b));
        far = Math.min(far, Math.max(a, b));
        if (far < near) return null;
    }
    return near;
}
```
