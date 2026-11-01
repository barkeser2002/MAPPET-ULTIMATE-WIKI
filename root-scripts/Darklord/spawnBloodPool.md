# Darklord.js — spawnBloodPool() (satır 1685)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnBloodPool(world, pool, tick)
{
    var phase = tick * 0.14;
    var saved = pool.saved || [];
    var sample = Math.min(saved.length, pool.spreadDone ? 24 : 34);

    for (var i = 0; i < sample; i++)
    {
        var b = saved[Math.floor(Math.random() * saved.length)];
        if (!b) continue;

        var x = Number(b.x) + 0.5 + (Math.random() - 0.5) * 0.55;
        var y = Number(b.y) + 1.03 + Math.sin(phase + i) * 0.018;
        var z = Number(b.z) + 0.5 + (Math.random() - 0.5) * 0.55;

        if (i % 4 === 0) spawnDbParticle(world, "smoke", x, y, z, 1, 0.025, 0.0, 0.025, 0.003);
        spawnRedDust(world, x, y + 0.015, z, 0.075, 0.0, 0.0, 0.72 + Math.random() * 0.35);
    }

    for (var j = 0; j < 12; j++)
    {
        var a = phase * 1.7 + j * 0.9 + Math.sin(j * 11.3) * 0.45;
        var rr = 0.22 + (j % 5) * 0.19 + Math.random() * 0.12;
        spawnRedDust(world, pool.x + Math.cos(a) * rr, pool.y + 0.08, pool.z + Math.sin(a) * rr, 0.14, 0.0, 0.0, 0.95);
    }
}
```
