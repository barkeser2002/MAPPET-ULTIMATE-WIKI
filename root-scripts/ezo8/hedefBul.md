# ezo8.js — hedefBul() (satır 187)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefBul(w, p) {
    var eye = konum(p);
    var look = p.getLook();

    try {
        eye.y += Number(p.getEyeHeight());
    } catch (e) {
        eye.y += 1.62;
    }

    var list = w.getEntities(
        eye.x, eye.y, eye.z,
        CONFIG.menzil
    );

    var best = null;
    var bestScore = 999999;

    for (var i = 0; i < list.size(); i++) {
        var e = list.get(i);

        if (!e) continue;

        try {
            if (!e.isPlayer()) continue;
            if (e.isSame(p)) continue;
        } catch (err) {
            continue;
        }

        var q = konum(e);

        var vx = q.x - eye.x;
        var vy = q.y + 0.9 - eye.y;
        var vz = q.z - eye.z;

        var t = vx * Number(look.x) +
            vy * Number(look.y) +
            vz * Number(look.z);

        if (t < 0.4 || t > CONFIG.menzil) continue;

        var px = vx - Number(look.x) * t;
        var py = vy - Number(look.y) * t;
        var pz = vz - Number(look.z) * t;

        var perp = Math.sqrt(px*px + py*py + pz*pz);

        if (perp > 1.0 + t * 0.025) continue;

        var score = perp + t * 0.002;

        if (score < bestScore) {
            bestScore = score;
            best = e;
        }
    }

    return best;
}
```
