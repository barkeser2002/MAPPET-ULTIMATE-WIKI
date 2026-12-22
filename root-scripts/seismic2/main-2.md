# seismic2.js — main() (satır 51)

[← seismic2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
    c.scheduleScript(15, function(ev)
    {
        var w = ev.getWorld();
        if (w) w.playSound(cx + 0.5, cy + 0.5, cz + 0.5, "entity.lightning.thunder", 5.0, 0.5);
    });

    // ---------- 3) İlk parlama / flaş parçacıkları ----------
    var hugeExplosion = mappet.getParticleType("hugeexplosion");
    var largeExplode  = mappet.getParticleType("largeexplode");
    var flame         = mappet.getParticleType("flame");
    var smoke         = mappet.getParticleType("largesmoke");
    var cloud         = mappet.getParticleType("cloud");

    world.spawnParticles(hugeExplosion, true, cx + 0.5, cy + 0.5, cz + 0.5, 6, 2, 2, 2, 0);
    world.spawnParticles(largeExplode, true, cx + 0.5, cy + 1, cz + 0.5, 40, RADIUS_H * 0.5, 2, RADIUS_H * 0.5, 0.02);
    world.spawnParticles(flame, true, cx + 0.5, cy + 1, cz + 0.5, 80, RADIUS_H * 0.4, 1, RADIUS_H * 0.4, 0.05);

    // ---------- 4) Blokları merkezden dışa, katman katman kaldır ----------
    var savedBlocks = [];

    for (var dy = 0; dy <= RADIUS_V; dy++)
    {
        scheduleLayer(c, cx, cy, cz, dy, savedBlocks, smoke, cloud);

        if (dy > 0)
        {
            scheduleLayer(c, cx, cy, cz, -dy, savedBlocks, smoke, cloud);
        }
    }

    // ---------- 5) 2 dakika sonra bölgeyi eski haline getir ----------
    c.scheduleScript(RESTORE_DELAY, function(ev)
    {
        var w = ev.getWorld();
        if (!w) return;

        for (var i = 0; i < savedBlocks.length; i++)
        {
            var b = savedBlocks[i];
            w.setBlock(b.x, b.y, b.z, b.block);
        }

        w.playSound(cx + 0.5, cy + 0.5, cz + 0.5, "block.stone.place", 2.0, 0.8);
    });
}
```
