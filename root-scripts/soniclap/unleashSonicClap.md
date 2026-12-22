# soniclap.js — unleashSonicClap() (satır 101)

[← soniclap.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](unleashSonicClap-2.md)

```javascript
/**
 * Asıl sonic clap: blokları zincirleme kırar, moblara hasar/geri tepme
 * uygular, dev bir parçacık dalgası oluşturur ve 10. saniyede blokların
 * geri gelmesini zamanlar.
 */
function unleashSonicClap(c, player, range, damage, knockBase, knockUp, restoreDelay)
{
    if (!player)
    {
        return;
    }

    var world = player.getWorld();
    var pos = player.getPosition();           // AYAK seviyesi, bu satırda "o anki" (2sn sonraki) konum
    var yawRad = player.getYaw() * Math.PI / 180;

    var dirX = -Math.sin(yawRad);              // ileri yön (yatay)
    var dirZ = Math.cos(yawRad);
    var perpX = -dirZ;                         // ileri yöne dik vektör
    var perpZ = dirX;

    var originX = pos.x + dirX * 1.2;
    var originY = pos.y + player.getEyeHeight() - 0.2;
    var originZ = pos.z + dirZ * 1.2;

    // ---- 1) ÇARPMA ANI: ses + merkezdeki büyük patlama + halka dalgası ----
    world.playSound("minecraft:entity.generic.explode", originX, originY, originZ, 2.0, 0.6);
    world.playSound("minecraft:entity.lightning.thunder", originX, originY, originZ, 1.5, 1.1);

    var explodeType = mappet.getParticleType("explode");
    var hugeExplode = mappet.getParticleType("hugeexplosion");
    var sweep       = mappet.getParticleType("sweepAttack");
    var cloudType   = mappet.getParticleType("cloud");
    var smokeType   = mappet.getParticleType("largesmoke");

    world.spawnParticles(hugeExplode, true, originX, originY, originZ, 1, 0, 0, 0, 0);
    world.spawnParticles(explodeType, true, originX, originY, originZ, 25, 0.6, 0.6, 0.6, 0.15);
```
