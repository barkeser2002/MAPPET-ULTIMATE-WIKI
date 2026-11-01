# MercanRey2.js — observe() (satır 780)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function observe(c, runId)
{
    var state = mappet.get(STATE_KEY);

    if (state == null || Number(state.runId) !== Number(runId))
    {
        return;
    }

    var caster = c.getServer().getEntity(String(state.caster));
    var target = c.getServer().getEntity(String(state.target));

    if (caster == null || !caster.isPlayer() || target == null || !target.isLivingBase())
    {
        mappet.set(STATE_KEY, null);
        return;
    }

    state = sampleState(state, caster, target);
    state.ticks = Number(state.ticks || 0) + INTERVAL;

    if (state.ticks >= OBSERVE_TICKS)
    {
        var profile = saveProfile(c, caster, target, state);

        sendProfile(caster, profile);
        mappet.set(STATE_KEY, null);
        return;
    }

    mappet.set(STATE_KEY, state);
    caster.sendActionBar("Ladron de Informacion: " + target.getName() + " | " + state.className + " okunuyor " + Math.round(state.ticks * 100 / OBSERVE_TICKS) + "%");
    c.scheduleScript(INTERVAL, function (context)
    {
        observe(context, runId);
    });
}
```
