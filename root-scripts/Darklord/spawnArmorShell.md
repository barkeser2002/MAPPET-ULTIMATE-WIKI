# Darklord.js — spawnArmorShell() (satır 2751)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnArmorShell(world, player, tick)
{
    var pos = player.getPosition();
    var phase = tick * 0.22;

    for (var layer = 0; layer < 3; layer++)
    {
        var y = pos.y + 0.35 + layer * 0.58;
        var radius = 0.45 + layer * 0.08;

        for (var i = 0; i < ARMOR_RING_POINTS; i += 2)
        {
            var a = phase + i * Math.PI * 2 / ARMOR_RING_POINTS + layer * 0.7;
            spawnRedDust(world, pos.x + Math.cos(a) * radius, y, pos.z + Math.sin(a) * radius, 0.035, 0.0, 0.0, 0.88);
        }
    }
}
```
