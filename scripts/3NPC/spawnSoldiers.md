# 3NPC.js — spawnSoldiers() (satır 377)

[← 3NPC.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnSoldiers(c, player)
{
    var p = player.getPosition();
    for (var i = 0; i < SOLDIER_COUNT; i++)
    {
        var ox = (Math.random() - 0.5) * 2 * SPAWN_SPREAD;
        var oz = (Math.random() - 0.5) * 2 * SPAWN_SPREAD;
        c.executeCommand("mp npc summon 3N");
        c.executeCommand("mp npc summon 3N");
        c.executeCommand("mp npc summon 3N");
    }
}
```
