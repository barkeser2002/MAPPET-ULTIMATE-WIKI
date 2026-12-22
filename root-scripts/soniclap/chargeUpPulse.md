# soniclap.js — chargeUpPulse() (satır 68)

[← soniclap.js](index.md) · [← Master](../../wiki.md)

```javascript
/**
 * Güç toplama parçacığı - oyuncunun baktığı yönde, ellerinin önünde
 * küçük bir enerji girdabı oluşturur.
 */
function chargeUpPulse(c, player, delay)
{
    c.scheduleScript(delay, function (c2)
    {
        if (!player)
        {
            return;
        }

        var world = player.getWorld();
        var pos = player.getPosition();
        var yawRad = player.getYaw() * Math.PI / 180;
        var dirX = -Math.sin(yawRad);
        var dirZ = Math.cos(yawRad);

        var handX = pos.x + dirX * 1.0;
        var handY = pos.y + player.getEyeHeight() - 0.3;
        var handZ = pos.z + dirZ * 1.0;

        var crit = mappet.getParticleType("crit");
        var portal = mappet.getParticleType("portal");

        world.spawnParticles(crit, false, handX, handY, handZ, 6, 0.25, 0.25, 0.25, 0.02);
        world.spawnParticles(portal, false, handX, handY, handZ, 10, 0.3, 0.3, 0.3, 0.05);
        world.playSound("minecraft:block.portal.ambient", pos.x, pos.y, pos.z, 0.6, 1.4);
    });
}
```
