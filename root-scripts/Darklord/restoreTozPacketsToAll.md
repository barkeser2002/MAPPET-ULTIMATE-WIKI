# Darklord.js — restoreTozPacketsToAll() (satır 3333)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function restoreTozPacketsToAll(c, owner)
{
    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            restoreTozForViewer(listGet(players, i), owner);
        }
    }
    catch (e) {}
}
```
