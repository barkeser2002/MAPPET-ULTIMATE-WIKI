# arkayatp.js — bakilanOyuncu() (satır 13)

[← arkayatp.js](index.md) · [← Master](../../wiki.md)

```javascript
function bakilanOyuncu(p)
{
    try
    {
        var ray = p.rayTrace(TARAMA);

        if (ray && ray.isEntity())
        {
            var e = ray.getEntity();

            if (e && e.isPlayer() && !e.isSame(p)) return e;
        }
    }
    catch (err)
    {
        mappet.getLogger().error("arkana_isinlan rayTrace hatasi: " + err);
    }

    return null;
}
```
