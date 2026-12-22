# PhantomDesync.js — etki() (satır 77)

[← PhantomDesync.js](index.md) · [← Master](../../wiki.md)

```javascript
function etki(w, p, x, y, z, r, hasar, itme)
{
    var l = w.getEntities(x, y, z, r);

    for (var i = 0; i < l.size(); i++)
    {
        var e = l.get(i);

        if (e.isSame(p)) { continue; }

        if (hasar > 0) { e.damage(hasar); }

        var ep = e.getPosition();
        var dx = ep.x - x, dy = ep.y - y, dz = ep.z - z;
        var d = Math.max(0.5, Math.sqrt(dx * dx + dy * dy + dz * dz));

        e.addMotion(dx / d * itme, 0.3 + Math.abs(itme) * 0.05, dz / d * itme);
    }
}
```
