# MercanElArosWorldFade.js — getAffectedPlayers() (satır 317)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function getAffectedPlayers(c, center)
{
    var affected = [];

    forEachPlayer(c, function (player)
    {
        if (isInZone(player, center))
        {
            affected.push(player);
        }
    });

    return affected;
}
```
