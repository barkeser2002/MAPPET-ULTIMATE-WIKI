# Darklord.js — spawnTozOrb() (satır 2942)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnTozOrb(world, cx, cy, cz, phase, side)
{
    spawnRedDust(world, cx, cy, cz, 1.0, 0.0, 0.0, 1.25);

    for (var i = 0; i < TOZ_ORB_POINTS; i++)
    {
        var a = phase + i * Math.PI * 2 / TOZ_ORB_POINTS;
        var b = phase * 0.7 + i * 1.618;
        var ring = Math.cos(b) * TOZ_ORB_RADIUS;
        var y = Math.sin(b) * TOZ_ORB_RADIUS;

        spawnRedDust(world,
            cx + Math.cos(a) * ring,
            cy + y,
            cz + Math.sin(a) * ring,
            0.95, 0.0, 0.0, 1.05);

        if (i % 2 === 0)
        {
            spawnRedDust(world,
                cx + Math.cos(a + side * 0.7) * ring * 0.55,
                cy - y * 0.45,
                cz + Math.sin(a + side * 0.7) * ring * 0.55,
                0.45, 0.0, 0.0, 0.8);
        }
    }
}
```
