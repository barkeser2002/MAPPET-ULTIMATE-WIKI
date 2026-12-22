# cekim_kuyusu.js — tick() (satır 380)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tick-2.md)

```javascript
function tick(c)
{
    var player = c.getSubject();

    if (!player || !player.isPlayer())
    {
        return;
    }

    var states = player.getStates();

    if (!states)
    {
        return;
    }

    if (states.getNumber(STATE_ACTIVE) <= 0)
    {
        return;
    }

    var until = states.getNumber(STATE_ACTIVE_UNTIL);

    if (until <= nowMs())
    {
        deactivate(c, player);
        return;
    }

    var world = player.getWorld();

    if (!world)
    {
        return;
    }

    var cx = states.getNumber(STATE_X);
    var cy = states.getNumber(STATE_Y);
    var cz = states.getNumber(STATE_Z);

    var entities = world.getEntities(cx, cy, cz, RADIUS);

    var i;
    var entity;
    var dist;

    for (i = 0; i < entities.size(); i++)
    {
        entity = entities.get(i);

        if (!entity)
        {
            continue;
        }

        try
        {
            if (entity.isSame(player))
            {
                continue;
            }
        }
        catch (e)
        {
            continue;
        }

        dist = pullEntity(entity, cx, cy, cz);

        if (dist < CRUSH_RADIUS)
        {
            damage(entity, CRUSH_DAMAGE);
            spawnParticle(world, "SMOKE_NORMAL", cx, cy, cz, 3, 0.4, 0.4, 0.4, 0.01);
        }
    }

    blackHoleEffect(world, cx, cy, cz);

    if (SHOW_ACTIONBAR)
    {
        sendActionBar(player, "\u00a74Çekim Kuyusu \u00a78| \u00a7f" + secondsLeft(until) + "s");
    }

    var lastSound = states.getNumber(STATE_LAST_SOUND);
```
