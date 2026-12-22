# amasyalienerjiisini.js — enerjiAcil() (satır 1565)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiAcil(c)
{
    try
    {
        var ps = liste(c.getServer().getAllPlayers());

        for (var i = 0; i < ps.length; i++)
        {
            var st = ps[i].getStates();

            st.setNumber("eb_sk", 0);
            st.setNumber("eb_hb", 0);
            isaretYaz(st, []);
            isinlariYaz(ps[i], []);
            efektAl(ps[i], "resistance");
        }

        c.getSubject().send(SS + "a[Energy Beam] T\u00fcm kalkanlar ve i\u015faretler s\u0131f\u0131rland\u0131.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}
```
