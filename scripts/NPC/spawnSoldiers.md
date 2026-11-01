# NPC.js — spawnSoldiers() (satır 414)

[← NPC.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnSoldiers(c, player)
{
    var p = player.getPosition();
    for (var i = 0; i < SOLDIER_COUNT; i++)
    {
        var ox = (Math.random() - 0.5) * 2 * SPAWN_SPREAD;
        var oz = (Math.random() - 0.5) * 2 * SPAWN_SPREAD;
        var x = (p.x + ox).toFixed(2);
        var y = p.y.toFixed(2);
        var z = (p.z + oz).toFixed(2);
        
        c.executeCommand("mp npc summon NANO");
        c.executeCommand("mp npc summon NANOS");
    }
}
```
