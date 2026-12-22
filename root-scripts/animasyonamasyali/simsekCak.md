# animasyonamasyali.js — simsekCak() (satır 1088)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tek bir şimşek: gerçek yıldırım ya da sahte (efekt + ses)
function simsekCak(c, p, s)
{
    var world = p.getWorld();

    if (SIMSEK_GERCEK)
    {
        var r = 0;

        try { r = c.executeCommand("summon lightning_bolt " + s.x.toFixed(2) + " " + s.y.toFixed(2) + " " + s.z.toFixed(2)); }
        catch (err) { r = 0; }

        if (!(r >= 1))
        {
            try { world.spawnEntity("lightning_bolt", s.x, s.y, s.z); }
            catch (e2) {}
        }
    }
    else
    {
        for (var i = 0; i < 24; i++) par(world, (i % 3 === 0) ? "endRod" : "crit", s.x + (Math.random() - 0.5) * 0.4, s.y + i * 0.6, s.z + (Math.random() - 0.5) * 0.4, 1, 0.05, 0.05, 0.05, 0.02);

        ses(world, "entity.lightning.thunder", s.x, s.y, s.z, 3.0, 1.0);
        ses(world, "entity.lightning.impact", s.x, s.y, s.z, 2.0, 1.0);
    }

    par(world, "happyVillager", s.x, s.y + 0.5, s.z, 14, 0.5, 0.6, 0.5, 0.2);
}
```
