# pirt3.js — runProjectile() (satır 166)

[← pirt3.js](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](runProjectile-5.md)

```javascript
    } else {
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_LASER_1, nextPos.x, nextPos.y, nextPos.z, 15, 0.5, 0.5, 0.5, 0.05);
        world.playSound("minecraft:block.fire.extinguish", nextPos.x, nextPos.y, nextPos.z, 1.0, 1.2);
    }
}
```
