# pirt3.js — runOrbit() (satır 88)

[← pirt3.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](runOrbit-2.md)

```javascript
function runOrbit(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) {
        return; 
    }

    var world = c.getWorld();
    var tick = c.getValue("tick");

    var pos = player.getPosition();
    var tFactor = tick / SPELL_CONFIG.ORBIT_TICKS; // 0.0 -> 1.0

    // Yüksek yoğunluklu sarmal
    for (var k = 0; k < 24; k++) {
        var subTick = tick + k / 24;
        var subT = subTick / SPELL_CONFIG.ORBIT_TICKS;
        if (subT > 1.0) subT = 1.0;

        var radius = 5.5 * (1.0 - subT) + 0.1;
        var angle = subTick * SPELL_CONFIG.ORBIT_ROTATION_SPEED;

        var py = pos.y + (4.5 * (1.0 - subT)) + 1.0;

        var px1 = pos.x + radius * Math.cos(angle);
        var pz1 = pos.z + radius * Math.sin(angle);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_1, px1, py, pz1, 8, 0.28, 0.28, 0.28, 0.05);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_3, px1, py, pz1, 5, 0.22, 0.22, 0.22, 0.02);

        var px2 = pos.x + radius * Math.cos(angle + Math.PI);
        var pz2 = pos.z + radius * Math.sin(angle + Math.PI);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_2, px2, py, pz2, 8, 0.28, 0.28, 0.28, 0.05);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_3, px2, py, pz2, 5, 0.22, 0.22, 0.22, 0.02);
    }

    if (tick % 10 === 0) {
        world.playSound("minecraft:entity.wither.ambient", pos.x, pos.y + 1.0, pos.z, 0.6, 0.5 + (tFactor * 0.4));
        world.playSound("minecraft:block.portal.ambient", pos.x, pos.y + 1.0, pos.z, 0.8, 0.7 + (tFactor * 0.5));
    }

    tick++;
    c.setValue("tick", tick);

    if (tick < SPELL_CONFIG.ORBIT_TICKS) {
```
