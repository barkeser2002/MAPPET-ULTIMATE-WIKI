# amasyalisakinelleme.js — findGazeTarget() (satır 709)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  HEDEF BULMA
// ---------------------------------------------------------------------
function findGazeTarget(p, S, now) {
    var ray = p.rayTrace(S.range);

    if (ray.isEntity()) {
        var direct = ray.getEntity();

        if (validTarget(p, direct)) {
            return direct;
        }
    }

    if (S.assist !== 1 || !due("ye_tm_assist_" + p.getName(), 100, now)) {
        return null;
    }

    var pos = p.getPosition();
    var eyeY = pos.y + p.getEyeHeight();
    var look = p.getLook();
    var maxT = S.range;

    // Arada blok varsa onun ötesine bakma
    if (ray.isBlock()) {
        var h = ray.getHitPosition();
        var bx = h.x - pos.x;
        var by = h.y - eyeY;
        var bz = h.z - pos.z;

        maxT = Math.sqrt(bx * bx + by * by + bz * bz);
    }

    var list = p.getWorld().getEntities(pos.x, eyeY, pos.z, Math.min(50, S.range));
    var best = null;
    var bestT = 1e9;
    var r2 = CFG.AIM_RADIUS * CFG.AIM_RADIUS;

    for (var i = 0; i < list.size(); i++) {
        var e = list.get(i);

        if (!validTarget(p, e)) {
            continue;
        }

        var ep = e.getPosition();
        var vx = ep.x - pos.x;
        var vy = (ep.y + e.getHeight() / 2) - eyeY;
        var vz = ep.z - pos.z;
        var t = vx * look.x + vy * look.y + vz * look.z;

        if (t <= 0 || t > maxT) {
            continue;
        }

        var perp2 = (vx * vx + vy * vy + vz * vz) - t * t;

        if (perp2 <= r2 && t < bestT) {
            bestT = t;
            best = e;
        }
    }

    return best;
}
```
