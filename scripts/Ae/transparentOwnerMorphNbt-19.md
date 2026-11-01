# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 19/38 · [önceki](transparentOwnerMorphNbt-18.md) · [sonraki](transparentOwnerMorphNbt-20.md)

```javascript
            len = 1.0;
        }

        var px = -dz / len;
        var pz = dx / len;
        var list = side === "ally" ? state.allyNames : state.enemyNames;
        var index = 0;
        var playerName = player.getName();

        for (var i = 0; i < list.length; i++)
        {
            if (list[i] === playerName)
            {
                index = i;
                break;
            }
        }

        var sign = index % 2 === 0 ? 1.0 : -1.0;
        var offset = 1.45 + Math.floor(index / 2) * 1.1;
        var x = ap.x + px * sign * offset;
        var z = ap.z + pz * sign * offset;

        player.setPosition(x, state.centerY, z);
        keepInside(player, state);
        try { player.setMotion(0, 0, 0); } catch (e2) {}
    }
    catch (e3)
    {
        forceIntoDomain(c, player, state, anchor);
    }
}

function enforceAllyInDomain(c, ally, state, owner, target)
{
    if (!ally) return;

    saveSideOriginalMorph(ally, state, "ally");
    stopSpectator(ally, state);

    try
    {
        if (ally.getDimension && ally.getDimension() !== state.dimension)
        {
            forceIntoDomain(c, ally, state, owner);
            placeOnSide(c, ally, state, "ally", owner, target);
        }
    }
    catch (e1) {}

    try
    {
        var pos = ally.getPosition();
        if (horizontalDistance(pos, state) > state.radius - 1.0 || Math.abs(pos.y - state.centerY) > 5.0)
        {
            placeOnSide(c, ally, state, "ally", owner, target);
        }
        else
        {
            keepInside(ally, state);
        }
    }
    catch (e2) {}

    protectAlly(c, ally, state);
}
```
