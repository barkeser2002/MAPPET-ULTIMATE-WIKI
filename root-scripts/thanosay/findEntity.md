# thanosay.js — findEntity() (satır 389)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ay yasam dongusu
function findEntity(c, w, uid, near)
{
    try
    {
        var e = c.getServer().getEntity(uid);

        if (e) return e;
    }
    catch (err) {}

    try
    {
        var list = w.getEntities(near.x, near.y, near.z, 50);

        for (var i = 0; i < list.size(); i++)
        {
            if (String(list.get(i).getUniqueId()) === uid) return list.get(i);
        }
    }
    catch (err2) {}

    return null;
}
```
