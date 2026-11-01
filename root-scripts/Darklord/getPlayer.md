# Darklord.js — getPlayer() (satır 165)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function getPlayer(c)
{
    var p = null;
    try
    {
        p = c.getPlayer();
        if (p && p.getName) return p;
    }
    catch (e1) {}

    try
    {
        p = c.getSubject();
        if (p && p.getName) return p;
    }
    catch (e2) {}

    var keys = ["player", "subject", "entity", "owner"];
    for (var i = 0; i < keys.length; i++)
    {
        try
        {
            p = c.getValue(keys[i]);
            if (p && p.getName) return p;
        }
        catch (e3) {}
    }

    return null;
}
```
