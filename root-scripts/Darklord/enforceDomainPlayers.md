# Darklord.js — enforceDomainPlayers() (satır 2522)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function enforceDomainPlayers(c, domain, tick)
{
    var players = allPlayers(c);
    var cx = Number(domain.x);
    var cz = Number(domain.z);
    var floorY = Number(domain.y);
    var r = Number(domain.radius || DOMAIN_RADIUS);
    var h = Number(domain.height || DOMAIN_HEIGHT);
    var insideLimitR = r - 2.8;
    var insideSafeR = r - 5.4;
    var outsideR = r + 5.6;
    var participants = domain.participants || {};

    for (var i = 0; i < listSize(players); i++)
    {
        var pl = listGet(players, i);
        if (!pl || !pl.getName) continue;
        if (getDimensionSafe(pl) !== Number(domain.dim)) continue;

        var pos = pl.getPosition();
        var dx = pos.x - cx;
        var dz = pos.z - cz;
        var dist = Math.sqrt(dx * dx + dz * dz);
        var verticalNear = pos.y >= floorY - 2.0 && pos.y <= floorY + h + 3.0;
        var participant = participants[lower(pl.getName())] === true;
        var safeY = clampNumber(pos.y, floorY + 1.0, floorY + h - 2.0);

        if ((participant || (verticalNear && dist <= r + 1.0)) && tick % 10 === 0)
        {
            forceSurvival(c, pl);
        }

        if (participant)
        {
            if (dist > insideLimitR || pos.y < floorY + 0.4 || pos.y > floorY + h - 1.2)
            {
                moveDomainPlayer(pl, cx, safeY, cz, dx, dz, insideSafeR);
            }
        }
        else if (verticalNear && dist < r + 1.8)
        {
            moveDomainPlayer(pl, cx, safeY, cz, dx, dz, outsideR);
        }
    }
}
```
