# viltrumalt.js — main() (satır 28)

[← viltrumalt.js](index.md) · [← Master](../../wiki.md)

```javascript
/**
 * Ana Giriş Fonksiyonu (Anında Tetiklenir)
 */
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) return;

    var player = subject;
    var world = c.getWorld();
    var shooterUUID = player.getUniqueId();

    // Patlama HER ZAMAN oyuncunun tam ayağının altında oluşuyor
    var pos = player.getPosition();
    var tx = pos.x;
    var ty = pos.y;
    var tz = pos.z;

    // Patlama sesi
    world.playSound("minecraft:entity.generic.explode", tx, ty, tz, 1.8, 1.0);

    // Ağaç dalı / kök gibi düzensiz, derin çukur
    triggerStructuredExplosion(c, tx, ty, tz);

    // Canlılara hasar ver (kendini hariç tut)
    var hitEntities = world.getEntities(tx, ty, tz, SPELL_CONFIG.DAMAGE_RADIUS);
    if (hitEntities !== null) {
        for (var e = 0; e < hitEntities.size(); e++) {
            var ent = hitEntities.get(e);
            if (ent !== null && ent.getUniqueId() !== shooterUUID) {
                ent.damage(SPELL_CONFIG.DAMAGE_AMOUNT);
            }
        }
    }

    // Belirli süre sonra blokları geri getirmeye başla
    c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_START_TICK);
}
```
