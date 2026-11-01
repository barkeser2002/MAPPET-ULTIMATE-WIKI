# Ae.js — getNearestBondTarget() (satır 698)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function getNearestBondTarget(c, owner)
{
    var best = null;
    var bestDistance = BOND_RANGE * BOND_RANGE;

    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            var p = listGet(players, i);
            if (!p || !p.isPlayer || !p.isPlayer()) continue;
            if (isSamePlayer(p, owner)) continue;
            if (!sameDimension(owner, p)) continue;

            var d = distanceSqBetween(owner, p);
            if (d <= bestDistance)
            {
                best = p;
                bestDistance = d;
            }
        }
    }
    catch (e) {}

    return best;
}
```
