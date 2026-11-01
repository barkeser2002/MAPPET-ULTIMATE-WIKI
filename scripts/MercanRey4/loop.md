# MercanRey4.js — loop() (satır 292)

[← MercanRey4.js](index.md) · [← Master](../../wiki.md)

```javascript
function loop(c, runId)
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

    var profile = getKnowledge(target.getUniqueId());
    var prediction = predictMove(caster, target, profile);
    var ticks = Number(state.ticks || 0) + INTERVAL;
    var secondsLeft = Math.max(0, Math.ceil((DURATION - ticks) / 20));

    applyPotion(caster, ["speed"], 12, 1);
    applyPotion(caster, ["resistance"], 12, 0);
    applyPotion(caster, ["night_vision"], 80, 0);
    applyPotion(target, ["glowing"], 12, 0);

    caster.sendActionBar("Cha.: " + target.getName() + " -> " + prediction.next + " | " + prediction.certainty + "% | " + secondsLeft + "s");

    if (ticks % 40 === 0)
    {
        caster.send("Cha. okuma: " + prediction.next + " / Cevap: " + prediction.answer);
    }

    if (ticks >= DURATION)
    {
        caster.send("Cha. bitti: mat okumasi kapandi.");
        mappet.set(STATE_KEY, null);
        return;
    }

    saveState(caster, target, runId, ticks);
    c.scheduleScript(INTERVAL, function (context)
    {
        loop(context, runId);
    });
}
```
