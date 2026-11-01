# npc.js — spawnGuards() (satır 174)

[← npc.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnGuards(c, count)
{
    var base = c.getServer().getPlayer(TARGET_NAME);
    if (!base) base = c.getSubject();
    if (!base) return 0;

    var p = base.getPosition();

    for (var i = 0; i < count; i++)
    {
        var ox = (Math.random() - 0.5) * 2 * SPAWN_SPREAD;
        var oz = (Math.random() - 0.5) * 2 * SPAWN_SPREAD;

        var x = (p.x + ox).toFixed(2);
        var y = p.y.toFixed(2);
        var z = (p.z + oz).toFixed(2);

        // executeCommand /summon -> senin NBT'in (morph dahil) birebir korunur
        c.executeCommand("/summon armor_stand " + x + " " + y + " " + z + " " + GUARD_NBT);
    }

    return count;
}
```
