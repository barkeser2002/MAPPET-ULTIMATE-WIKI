# soniclap.js — unleashSonicClap() (satır 101)

[← soniclap.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](unleashSonicClap-4.md)

```javascript
        var falloff = 1.0 - (forwardDist / range) * 0.6; // yakındaki moblar daha güçlü itilir
        var knock = knockBase * falloff;

        entity.addMotion(dirX * knock, knockUp * falloff, dirZ * knock);

        var critType = mappet.getParticleType("crit");
        world.spawnParticles(critType, false, ePos.x, ePos.y + entity.getHeight() * 0.5, ePos.z, 8, 0.2, 0.3, 0.2, 0.08);
        world.playSound("minecraft:entity.player.attack.knockback", ePos.x, ePos.y, ePos.z, 1.0, 0.9);
    }

    // ---- 4) BLOKLARI TAM 10. SANİYEDE GERİ GETİR ----
    c.scheduleScript(restoreDelay, function (c3)
    {
        var w = player.getWorld();

        for (var k = 0; k < destroyedBlocks.length; k++)
        {
            var b = destroyedBlocks[k];

            w.setBlock(b.state, b.x, b.y, b.z); // orijinal block+meta birebir geri basılır
            w.spawnParticles(mappet.getParticleType("cloud"), false, b.x + 0.5, b.y + 0.5, b.z + 0.5, 3, 0.3, 0.3, 0.3, 0.02);
        }

        if (destroyedBlocks.length > 0)
        {
            w.playSound("minecraft:block.stone.place", pos.x, pos.y, pos.z, 1.0, 0.8);
        }
    });
}
```
