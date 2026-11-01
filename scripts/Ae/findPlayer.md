# Ae.js — findPlayer() (satır 327)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function findPlayer(c, name)
{
    try
    {
        var p = c.getServer().getPlayer(name);
        if (p) return p;
    }
    catch (e1) {}

    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            var q = listGet(players, i);
            if (q && q.getName && q.getName() === name) return q;
        }
    }
    catch (e2) {}

    return null;
}
```
