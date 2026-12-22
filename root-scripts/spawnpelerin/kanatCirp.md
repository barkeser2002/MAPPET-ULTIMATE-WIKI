# spawnpelerin.js — kanatCirp() (satır 530)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 3) KANAT
function kanatCirp(c, p, ayar, st)
{
    var w = p.getWorld();
    var pos = p.getPosition();
    var look = p.getLook();

    st.setNumber("lt_flapt", Number(w.getTotalTime()));

    try { p.addMotion(Number(look.x) * 0.9, 0.95, Number(look.z) * 0.9); } catch (err) { }

    if (ayar.dus) efektVer(p, "resistance", 80, 4);

    // r\u00fczgar: yak\u0131ndakileri iter
    var ents = liste(w.getEntities(pos.x, pos.y + 1, pos.z, 4.5));

    for (var i = 0; i < ents.length; i++)
    {
        var e = ents[i];

        if (!gecerli(p, e)) continue;

        var ep = e.getPosition();
        var dx = ep.x - pos.x, dz = ep.z - pos.z;
        var L = Math.sqrt(dx * dx + dz * dz) || 1;

        try { e.addMotion(dx / L * 0.8, 0.35, dz / L * 0.8); } catch (e2) { }
    }

    ses(w, "minecraft:entity.bat.takeoff", pos.x, pos.y, pos.z, 1.0, 0.5);
    ses(w, "minecraft:entity.enderdragon.flap", pos.x, pos.y, pos.z, 0.9, 1.2);
    par(w, "cloud", pos.x, pos.y + 0.2, pos.z, 18, 1.2, 0.1, 1.2, 0.1);
    par(w, "smoke", pos.x, pos.y + 0.5, pos.z, 12, 0.8, 0.2, 0.8, 0.08);

    return true;
}
```
