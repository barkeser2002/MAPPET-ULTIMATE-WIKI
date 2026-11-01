# MercanElArosSky.js — tick() (satır 125)

[← MercanElArosSky.js](index.md) · [← Master](../../wiki.md)

```javascript
function tick(c)
{
    var player = c.getSubject();
    var state = mappet.get(STATE_KEY);

    if (state == null || state.uuid == null)
    {
        return;
    }

    var ticks = Number(state.ticks || 0) + 1;

    if (ticks < REFRESH_INTERVAL)
    {
        saveState(state.uuid, ticks);
        return;
    }

    var center = c.getServer().getEntity(String(state.uuid));

    try
    {
        if (center == null || !center.isPlayer())
        {
            resetAllSky(c);
            mappet.set(STATE_KEY, null);
            return;
        }

        saveState(state.uuid, 0);
        applyAreaSky(c, center);
    }
    catch (e)
    {
        mappet.set(STATE_KEY, null);
    }
}
```
