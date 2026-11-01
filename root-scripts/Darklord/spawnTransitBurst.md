# Darklord.js — spawnTransitBurst() (satır 3407)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnTransitBurst(world, x, y, z)
{
    for (var i = 0; i < 34; i++)
    {
        var a = i * Math.PI * 2 / 34;
        var r = 0.25 + (i % 5) * 0.11;
        spawnRedDust(world, x + Math.cos(a) * r, y + Math.sin(i * 0.7) * 0.5, z + Math.sin(a) * r, 0.80, 0.0, 0.0, 1.0);
    }

    spawnDbParticle(world, "smoke", x, y, z, 12, 0.25, 0.35, 0.25, 0.01);
}
```
