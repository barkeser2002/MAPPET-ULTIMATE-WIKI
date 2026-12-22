# guctasi.js — act_ps() (satır 1546)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function act_ps(X, a)
{
    var verb = a[1];
    var r;

    syncSets(X);
    X.set = setsGet(X.st, X.uid);

    if (verb === "pn") r = castPunch(X.c, X.p);
    else if (verb === "sl") r = castSlam(X.c, X.p);
    else if (verb === "nv") r = castNova(X.c, X.p);
    else if (verb === "bm")
    {
        var was = pGet(X.uid).bm > 0;

        r = toggleBeam(X.c, X.p);

        if (r.ok && !was)
        {
            try { X.p.closeUI(); } catch (e) {}

            return false;
        }

        return r;
    }
    else if (verb === "ov") return toggleOverdrive(X.c, X.p);
    else if (verb === "dur") return castStop(X.c, X.p);
    else return false;

    if (r.ok)
    {
        try { X.p.closeUI(); } catch (e2) {}

        return false;
    }

    return r;
}
```
