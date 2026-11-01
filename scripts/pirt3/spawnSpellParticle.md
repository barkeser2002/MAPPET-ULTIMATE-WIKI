# pirt3.js — spawnSpellParticle() (satır 74)

[← pirt3.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnSpellParticle(world, typeName, x, y, z, count, dx, dy, dz, speed) {
    var pType = mappet.getParticleType(typeName);
    if (pType === null) return;

    if (typeName === "fallingdust") {
        world.spawnParticles(pType, false, x, y, z, count, dx, dy, dz, speed, SPELL_CONFIG.FALLINGDUST_BLOCK_STATE);
    } else {
        world.spawnParticles(pType, false, x, y, z, count, dx, dy, dz, speed);
    }
}
```
