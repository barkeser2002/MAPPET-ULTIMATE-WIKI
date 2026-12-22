# KezarAda.js — findPlayer() (satır 741)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function findPlayer(c, name)
{
    if (!name) return null;

    try
    {
        var server = c.getServer();
        if (server && server.getPlayer)
        {
            var direct = server.getPlayer(name);
            if (direct) return direct;
        }
    }
    catch (e1) {}

    try
    {
        var list = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(list); i++)
        {
            var p = listGet(list, i);
            if (p && normalizeCmd(getName(p)) === normalizeCmd(name)) return p;
        }
    }
    catch (e2) {}

    return null;
}
```
