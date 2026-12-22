# sasara.js — patlat() (satır 94)

[← sasara.js](index.md) · [← Master](../../wiki.md)

```javascript
/**
 * Vurulan kisinin durdugu noktada patlamayi gerceklestirir.
 */
function patlat(c, victim, px, py, pz) {
    var world = c.getWorld();
    var gy = findSurfaceY(world, px, py, pz);

    world.playSound("minecraft:entity.generic.explode", px, gy, pz, 1.8, 1.0);

    triggerStructuredExplosion(c, px, gy, pz);

    var hitEntities = world.getEntities(px, gy, pz, SPELL_CONFIG.DAMAGE_RADIUS);
    if (hitEntities !== null) {
        for (var e = 0; e < hitEntities.size(); e++) {
            var ent = hitEntities.get(e);
            if (ent === null) continue;

            if (!SPELL_CONFIG.DAMAGE_VICTIM && victim !== null && victim !== undefined && isSameEntity(ent, victim)) {
                continue;
            }

            ent.damage(SPELL_CONFIG.DAMAGE_AMOUNT);
        }
    }

    c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_START_TICK);
}
```
