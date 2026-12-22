# kaosparcalama.js — zirhKir() (satır 878)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function zirhKir(w, h, rec, z)
{
    if (rec.zirh === 2) return;

    var s = null;

    try { s = h[z[1]](); } catch (err) { s = null; }

    if (s === null || s === undefined) return;

    try { if (s.isEmpty()) return; } catch (e2) { return; }

    var pos = h.getPosition();
    var y = rec.yTut + z[4];

    // k\u0131z\u0131l k\u0131r\u0131lma patlamas\u0131
    par(w, "explode", rec.x, y, rec.z, 2, 0.3, 0.3, 0.3, 0.0);
    par(w, "crit", rec.x, y, rec.z, 24, 0.5, 0.4, 0.5, 0.6);

    for (var i = 0; i < 46; i++) toz(w, rec.x + rnd(-0.6, 0.6), y + rnd(-0.5, 0.5), rec.z + rnd(-0.6, 0.6), i % 3 === 0 ? PEMBE : KIRMIZI);

    ses(w, "minecraft:entity.item.break", rec.x, y, rec.z, 1.0, 0.7);
    ses(w, "minecraft:block.anvil.break", rec.x, y, rec.z, 0.8, 1.2);
    ses(w, "minecraft:block.glass.break", rec.x, y, rec.z, 0.7, 0.6);

    try
    {
        // par\u00e7ay\u0131 \u00fczerinden al
        h[z[2]](mappet.createItem("minecraft:air"));

        // d\u00fc\u015f\u00fcr modu: ger\u00e7ek e\u015fya yere d\u00fc\u015fer
        if (rec.zirh === 1) w.dropItemStack(s, rec.x + rnd(-0.6, 0.6), rec.gy + 0.4, rec.z + rnd(-0.6, 0.6));
    }
    catch (e3) { }
}
```
