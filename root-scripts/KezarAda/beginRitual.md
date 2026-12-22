# KezarAda.js — beginRitual() (satır 372)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function beginRitual(c, owner, target, state)
{
    var pos = getPos(target);
    state.phase = "ritual";
    state.tick = 0;
    state.targetX = pos.x;
    state.targetY = pos.y + TARGET_LOCK_Y_OFFSET;
    state.targetZ = pos.z;
    state.startX = pos.x;
    state.startY = pos.y;
    state.startZ = pos.z;

    forceLockTarget(target, state);

    send(target, "\u00a78[\u00a74" + RP_NAME + "\u00a78] \u00a77Ruhun, olumun sessiz avucuna teslim ediliyor...");
    titleTarget(c, target, "\u00a74Kezar", "\u00a78Ruhun olumun sessiz avucuna teslim ediliyor...");
    send(owner, "\u00a77Adak cemberi acildi. Hedef artik cemberden kopamaz.");

    playAtState(c, state, "minecraft:entity.evocation_illager.prepare_summon", 0.95, 0.55);
    playAtState(c, state, "minecraft:block.portal.ambient", 0.65, 0.45);

    saveState(state);
    scheduleLoop(c, state.runId);
}
```
