# MercanMappetSkyChanger.js — forEachPlayer() (satır 136)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function forEachPlayer(c, consumer)
{
    var players = c.getServer().getAllPlayers();

    for (var i = 0; i < players.size(); i++)
    {
        consumer(players.get(i));
    }
}
```
