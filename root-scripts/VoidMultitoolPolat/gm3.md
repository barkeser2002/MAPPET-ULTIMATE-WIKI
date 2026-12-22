# VoidMultitoolPolat.js — gm3() (satır 126)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function gm3(c, player)
{
    try
    {
        player.setGameMode(3);
    }
    catch (err)
    {
        hataYaz("gm3 (setGameMode)", err);

        try { c.executeCommand("/gamemode 3 " + player.getName()); } catch (err2) { hataYaz("gm3 (komut)", err2); }
    }
}
```
