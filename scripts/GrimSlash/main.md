# GrimSlash.js — main() (satır 1)

[← GrimSlash.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var player = c.getSubject();
    var world = c.getWorld();
    var pos = player.getPosition();
    var look = player.getLook();
    var yaw = player.getYaw() * Math.PI / 180;
    var pitch = player.getPitch() * Math.PI / 180;

    // animasyon eventi
    c.executeCommand("mp event trigger " + player.getName() + " grimanimation");

    // 60 tick bekle sonra kesik
    c.scheduleScript(60, function(ctx)
    {
        var playerPos = player.getPosition();

        // sweep attack alanı: sağa sola 7, öne arkaya 7, aşağı yukarı 4
        var genislikX = 7;
        var genislikZ = 7;
        var genislikY = 4;

        // yaw bazlı sağ vektör
        var rightX = Math.cos(yaw);
        var rightZ = Math.sin(yaw);
        // ileri vektör
        var fwdX = -Math.sin(yaw);
        var fwdZ = Math.cos(yaw);

        var hasar = false;

        // sweep particle + blok kırma
        for (var fw = -genislikZ; fw <= genislikZ; fw++)
        {
            for (var rl = -genislikX; rl <= genislikX; rl++)
            {
                for (var ud = -genislikY; ud <= genislikY; ud++)
                {
                    var wx = playerPos.x + fwdX * fw + rightX * rl;
                    var wy = playerPos.y + 1 + ud;
                    var wz = playerPos.z + fwdZ * fw + rightZ * rl;

                    // sweep partikülü
                    var sweepType = mappet.getParticleType("sweepAttack");
                    if (sweepType)
                        world.spawnParticles(sweepType, true, wx, wy, wz, 1, 0, 0, 0, 0);

                    // blok kırma
                    var bx = Math.floor(wx);
```
