# uzaytasi.js — bakisVarlik() (satır 586)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function bakisVarlik(c, p, menzil)
{
    try
    {
        var r = p.rayTrace(menzil);

        if (!r.isEntity()) return null;

        var e = r.getEntity();

        if (e === null || e === undefined || !e.isLivingBase()) return null;
        if (e.isPlayer() && lc(e.getName()) === lc(p.getName())) return null;

        return e;
    }
    catch (err) { return null; }
}
```
