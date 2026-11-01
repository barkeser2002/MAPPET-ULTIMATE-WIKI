# Ae.js — applyVanishPacketsToAll() (satır 593)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyVanishPacketsToAll(c, owner)
{
    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            hideTargetForViewer(listGet(players, i), owner);
        }
    }
    catch (e) {}
}
```
