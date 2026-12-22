# viltrumpat.js — main() (satır 23)

[← viltrumpat.js](index.md) · [← Master](../../wiki.md)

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

    // 🎯 Hedef Noktayı Hesapla
    var ray = player.rayTrace(SPELL_CONFIG.MAX_RANGE);
    var tx, ty, tz;
    
    if (ray && !ray.isMissed()) {
        var hitPos = ray.getHitPosition();
        tx = hitPos.x; ty = hitPos.y; tz = hitPos.z;
    } else {
        var look = player.getLook();
        var startPos = player.getPosition().add(mappet.vector(0, player.getEyeHeight(), 0));
        var targetPos = startPos.add(look.multiply(SPELL_CONFIG.MAX_RANGE));
        tx = targetPos.x; ty = targetPos.y; tz = targetPos.z;
    }

    // 🔊 30 BLOK MESAFELİ PATLAMA SESİ
    world.playSound("minecraft:entity.generic.explode", tx, ty, tz, 1.8, 1.0);

    // 💥 5x5 RASTGELE DERİNLİKLİ PATLAMA
    triggerStructuredExplosion(c, tx, ty, tz);

    // ⚔️ Canlılara Hasar Ver
    var hitEntities = world.getEntities(tx, ty, tz, SPELL_CONFIG.DAMAGE_RADIUS);
    if (hitEntities !== null) {
        for (var e = 0; e < hitEntities.size(); e++) {
            var ent = hitEntities.get(e);
            if (ent !== null && ent.getUniqueId() !== shooterUUID) {
                ent.damage(SPELL_CONFIG.DAMAGE_AMOUNT);
            }
        }
    }

    // ⏳ 2 Saniye sonra blokları geri getir
    c.scheduleScript("restoreLayerStep", SPELL_CONFIG.RESTORE_START_TICK);
}
```
