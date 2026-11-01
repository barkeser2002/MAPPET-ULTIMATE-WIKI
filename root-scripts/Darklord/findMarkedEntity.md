# Darklord.js — findMarkedEntity() (satır 3446)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function findMarkedEntity(c, mark)
{
    if (!mark) return null;

    try
    {
        if (mark.name)
        {
            var player = c.getServer().getPlayer(String(mark.name));
            if (player) return player;
        }
    }
    catch (e1) {}

    try
    {
        if (mark.uuid)
        {
            var ent = c.getServer().getEntity(String(mark.uuid));
            if (ent) return ent;
        }
    }
    catch (e2) {}

    return null;
}
```
