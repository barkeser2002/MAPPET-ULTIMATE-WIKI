# Ae.js — restoreVanishPacketsToAll() (satır 606)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function restoreVanishPacketsToAll(c, owner)
{
    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            restoreTargetForViewer(listGet(players, i), owner);
        }
    }
    catch (e) {}
}
```
