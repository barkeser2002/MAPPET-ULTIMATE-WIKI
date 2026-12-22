# spawnpelerin.js — temizOyuncu() (satır 1164)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  OTURUM
// ---------------------------------------------------------------------
function temizOyuncu(c, p)
{
    var q = kuyrukOku(p);

    for (var i = 0; i < q.length; i++)
    {
        if (q[i].t === "zc")
        {
            var h = null;

            try { h = c.getServer().getEntity(q[i].u); } catch (err) { h = null; }

            if (h !== null && h !== undefined) { try { h.unlockPosition(); } catch (e2) { } }
        }
    }

    kuyrukYaz(p, []);
    efektAl(p, "jump_boost");
    efektAl(p, "resistance");
    p.getStates().setNumber("lt_on", 0);
    p.getStates().setNumber("lt_hb", 0);
}
```
