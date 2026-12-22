# kaosparcalama.js — kaosAcil() (satır 1123)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function kaosAcil(c)
{
    try
    {
        var ps = liste(c.getServer().getAllPlayers());
        var n = 0;

        for (var i = 0; i < ps.length; i++)
        {
            var l = kayitOku(ps[i]);

            for (var j = 0; j < l.length; j++)
            {
                var h = null;

                try { h = c.getServer().getEntity(l[j].u); } catch (err) { h = null; }

                if (h !== null && h !== undefined) { temizle(h, l[j], false); n++; }
            }

            kayitYaz(ps[i], []);
            ps[i].getStates().setNumber("zk_hb", 0);

            if (num(ps[i].getStates(), "zk_on", 0) === 1) temizle(ps[i], null, false);
        }

        c.getSubject().send(SS + "a[Kaos] " + n + " ki\u015fi serbest b\u0131rak\u0131ld\u0131.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}
```
