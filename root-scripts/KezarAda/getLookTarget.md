# KezarAda.js — getLookTarget() (satır 579)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function getLookTarget(player, range)
{
    try
    {
        var r = player.rayTrace(range);
        if (!r) return null;

        try
        {
            if (r.getEntity)
            {
                var e = r.getEntity();
                if (isPlayer(e)) return e;
            }
        }
        catch (e1) {}

        if (isPlayer(r)) return r;
    }
    catch (e2) {}

    return null;
}
```
