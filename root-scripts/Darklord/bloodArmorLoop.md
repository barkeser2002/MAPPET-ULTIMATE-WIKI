# Darklord.js — bloodArmorLoop() (satır 2726)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function bloodArmorLoop(c, playerName, runId, tick)
{
    if (!isArmorActive(playerName)) return;
    if (getArmorRun(playerName) !== Number(runId)) return;

    var p = findPlayer(c, playerName);
    if (!p)
    {
        setArmorActive(playerName, false);
        return;
    }

    applyPotionSafe(p, "resistance", 60, 3, false);
    applyPotionSafe(p, "minecraft:resistance", 60, 3, false);
    applyPotionSafe(p, "absorption", 60, 1, false);
    applyPotionSafe(p, "minecraft:absorption", 60, 1, false);
    applyPotionSafe(p, "slowness", 40, 0, false);
    applyPotionSafe(p, "minecraft:slowness", 40, 0, false);
    spawnArmorShell(p.getWorld(), p, tick);

    c.scheduleScript(ARMOR_LOOP_TICKS, function(ctx) {
        bloodArmorLoop(ctx, playerName, runId, tick + 1);
    });
}
```
