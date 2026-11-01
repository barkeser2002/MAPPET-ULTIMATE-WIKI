# MercanRey1.js — loop() (satır 684)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function loop(c, runId)
{
    var state = mappet.get(STATE_KEY);

    if (state == null || Number(state.runId) !== Number(runId))
    {
        return;
    }

    var player = c.getServer().getEntity(String(state.caster));

    if (player == null || !player.isPlayer())
    {
        mappet.set(STATE_KEY, null);
        return;
    }

    var report = scan(player);
    var ticks = Number(state.ticks || 0) + INTERVAL;

    mappet.set(LAST_KEY_PREFIX + player.getUniqueId(), report);
    applyPotion(player, "speed", 20, 0);
    applyPotion(player, "night_vision", 220, 0);
    player.sendActionBar(report.actionBar);

    if (ticks >= DURATION)
    {
        sendReport(player, report);
        mappet.set(STATE_KEY, null);
        return;
    }

    saveState(player, runId, ticks);
    c.scheduleScript(INTERVAL, function (context)
    {
        loop(context, runId);
    });
}
```
