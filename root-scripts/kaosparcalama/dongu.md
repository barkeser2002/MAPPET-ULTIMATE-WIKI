# kaosparcalama.js — dongu() (satır 591)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var l = kayitOku(p);

    if (l.length === 0)
    {
        st.setNumber("zk_hb", 0);

        return 0;
    }

    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var tut = [];

    st.setNumber("zk_hb", now);

    elGorseli(p, w, tt);

    for (var i = 0; i < l.length; i++)
    {
        var rec = l[i];
        var h = null;

        try { h = c.getServer().getEntity(rec.u); } catch (err) { h = null; }

        var devam = false;

        if (h !== null && h !== undefined) devam = kurbanAdim(c, p, h, w, rec, now, tt);

        if (devam) tut.push(rec);
        else if (h !== null && h !== undefined) temizle(h, rec, true);
    }

    kayitYaz(p, tut);

    return tut.length > 0 ? AYAR.dongu : 0;
}
```
