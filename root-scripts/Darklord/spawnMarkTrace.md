# Darklord.js — spawnMarkTrace() (satır 3482)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnMarkTrace(world, x, y, z)
{
    for (var ring = 0; ring < 3; ring++)
    {
        for (var i = 0; i < 18; i += 2)
        {
            var a = i * Math.PI * 2 / 18 + ring * 0.5;
            spawnRedDust(world, x + Math.cos(a) * (0.45 + ring * 0.18), y + ring * 0.25, z + Math.sin(a) * (0.45 + ring * 0.18), 0.95, 0.0, 0.0, 0.92);
        }
    }
}
```
