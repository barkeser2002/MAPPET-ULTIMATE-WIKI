# Darklord.js — applyTozPacketsToAll() (satır 3320)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyTozPacketsToAll(c, owner)
{
    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            hideTozForViewer(listGet(players, i), owner);
        }
    }
    catch (e) {}
}
```
