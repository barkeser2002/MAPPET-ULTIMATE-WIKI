# athenaarena.js — onlinePlayer() (satır 181)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function onlinePlayer(c, uid)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++)
    {
        if (String(l.get(i).getUniqueId()) === uid) return l.get(i);
    }

    return null;
}
```
