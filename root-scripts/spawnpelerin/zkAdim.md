# spawnpelerin.js — zkAdim() (satır 981)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// kanca: kendini y\u00fczeye f\u0131rlat
function zkAdim(p, w, rec, now, tt)
{
    var el = (now - rec.t0) / 1000;
    var pos = p.getPosition();
    var dx = rec.ax - pos.x, dy = rec.ay - (pos.y + 1), dz = rec.az - pos.z;
    var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    zincirCiz(w, elKonum(p), [rec.ax, rec.ay, rec.az], tt, 0.05);
    par(w, "crit", rec.ax, rec.ay, rec.az, 3, 0.1, 0.1, 0.1, 0.2);

    if (dist < 2.4 || el > 1.4)
    {
        try { p.setMotion(dx / dist * 0.2, 0.25, dz / dist * 0.2); } catch (err) { }

        return false;
    }

    try { p.setMotion(dx / dist * 0.95, dy / dist * 0.95 + 0.12, dz / dist * 0.95); } catch (e2) { }

    return true;
}
```
