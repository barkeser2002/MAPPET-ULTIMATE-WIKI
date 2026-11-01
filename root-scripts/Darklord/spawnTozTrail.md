# Darklord.js — spawnTozTrail() (satır 2919)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnTozTrail(world, pos, fwdX, fwdZ, rightX, rightZ, phase)
{
    for (var side = -1; side <= 1; side += 2)
    {
        for (var i = 1; i <= TOZ_TRAIL_POINTS; i++)
        {
            var t = i / TOZ_TRAIL_POINTS;
            var wave = Math.sin(phase - i * 0.52) * 0.26 * (1.0 - t * 0.35);
            var lift = Math.cos(phase * 0.8 - i * 0.45) * 0.22;
            var x = pos.x - fwdX * i * TOZ_TRAIL_DISTANCE + rightX * side * (0.44 + wave);
            var y = pos.y + 1.05 + lift + t * 0.35;
            var z = pos.z - fwdZ * i * TOZ_TRAIL_DISTANCE + rightZ * side * (0.44 + wave);

            spawnRedDust(world, x, y, z, 0.90, 0.0, 0.0, 0.95 - t * 0.25);
            spawnRedDust(world,
                x + rightX * side * 0.10,
                y + Math.sin(phase + i) * 0.08,
                z + rightZ * side * 0.10,
                0.35, 0.0, 0.0, 0.65);
        }
    }
}
```
