# Test (2).js — renderTraps() (satır 472)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function renderTraps(c, s) {
    var w = c.getWorld();
    var tnow = nowMs();
    for (var i = 0; i < s.traps.length; i++) {
        var tr = s.traps[i];
        var x = tr.x + 0.5;
        var y = tr.y + 0.65;
        var z = tr.z + 0.5;

        var publicFx = tr.publicUntil && tnow < tr.publicUntil;
        var pts = [
            [x + 0.28, y, z],
            [x - 0.28, y, z],
            [x, y, z + 0.28],
            [x, y, z - 0.28],
            [x, y + 0.05, z]
        ];

        for (var p = 0; p < pts.length; p++) {
            if (publicFx) {
                fx(w, "fireworksSpark", pts[p][0], pts[p][1], pts[p][2], 1, 0, 0, 0, 0);
            } else {
                c.executeCommand("particle fireworksSpark " + fmt(pts[p][0]) + " " + fmt(pts[p][1]) + " " + fmt(pts[p][2]) + " 0 0 0 0 1 force " + OWNER);
            }
        }
    }
}
```
