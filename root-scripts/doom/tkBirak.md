# doom.js — tkBirak() (satır 3245)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function tkBirak(p, r, w, firlat)
{
    var tk = r.tk;

    if (!tk) return;

    r.tk = null;
    donguDur(p, r, "tk_dongu", 6);

    var l = null;

    try { l = bakis(p); } catch (err) { l = null; }

    for (var i = 0; i < tk.liste.length; i++)
    {
        var e = tk.liste[i].e;

        try
        {
            e.setFallDistance(0);

            if (firlat && l) e.addMotion(l.x * 1.8, l.y * 1.8 + 0.25, l.z * 1.8);
        }
        catch (e1) {}
    }

    if (!w) return;

    try
    {
        if (firlat) efekt(w, "tk_firlat", elKonum(p, 0));
        else ses(w, "entity.illusion_illager.mirror_move", elKonum(p, 0), 0.7, 1.0);
    }
    catch (e2) {}
}
```
