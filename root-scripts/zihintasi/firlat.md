# zihintasi.js — firlat() (satır 721)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// telekinezide tutulan\u0131 bakt\u0131\u011f\u0131n y\u00f6ne f\u0131rlat\u0131r
function firlat(c, p, rec)
{
    var h = null;

    try { h = c.getServer().getEntity(rec.u); } catch (err) { h = null; }

    var l = tutOku(p), k = [];

    for (var i = 0; i < l.length; i++) if (l[i].u !== rec.u) k.push(l[i]);

    tutYaz(p, k);

    if (h === null || h === undefined) return;

    try { h.unlockPosition(); h.unlockRotation(); } catch (e2) { }

    var look = p.getLook();
    var w = p.getWorld();
    var pos = h.getPosition();

    try { h.setMotion(look.x * 2.1, look.y * 1.0 + 0.45, look.z * 2.1); } catch (e3) { }

    par(w, "explode", pos.x, pos.y + 1, pos.z, 1, 0, 0, 0, 0.0);
    par(w, "flame", pos.x, pos.y + 1, pos.z, 16, 0.3, 0.3, 0.3, 0.1);
    ses(w, "minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 0.6, 1.4);
    ses(w, "minecraft:entity.firework.launch", pos.x, pos.y, pos.z, 0.9, 1.0);

    mesaj(p, rec.n + " f\u0131rlat\u0131ld\u0131!");
}
```
