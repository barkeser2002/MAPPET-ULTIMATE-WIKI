# ezoickalkan.js — karadelik() (satır 151)

[← ezoickalkan.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](karadelik-2.md)

```javascript
function karadelik(c) {
    var p = c.getPlayer();
    if (!p) return;

    var w = c.getWorld();
    var pPos = p.getPosition();
    var look = p.getLook();
    var startX = pPos.x;
    var startY = pPos.y + p.getEyeHeight();
    var startZ = pPos.z;

    var ray = p.rayTrace(CONFIG.karadelik_menzil);
    var hitX, hitY, hitZ;

    if (ray && ray.isBlock()) {
        var bpos = ray.getBlock();
        hitX = bpos.x + 0.5;
        hitY = bpos.y + 0.5;
        hitZ = bpos.z + 0.5;
    } else if (ray && ray.isEntity()) {
        var ep = ray.getEntity().getPosition();
        hitX = ep.x; 
        hitY = ep.y + ray.getEntity().getHeight() / 2; 
        hitZ = ep.z;
    } else {
        hitX = startX + look.x * CONFIG.karadelik_menzil;
        hitY = startY + look.y * CONFIG.karadelik_menzil;
        hitZ = startZ + look.z * CONFIG.karadelik_menzil;
    }

    // İnce Lazer Çizimi (happyVillager)
    var dist = Math.sqrt((hitX-startX)*(hitX-startX) + (hitY-startY)*(hitY-startY) + (hitZ-startZ)*(hitZ-startZ));
    var ptDust = mappet.getParticleType("happyVillager");
    for (var i = 0; i < dist; i += 0.5) {
        var px = startX + look.x * i;
        var py = startY + look.y * i;
        var pz = startZ + look.z * i;
        if (ptDust) w.spawnParticles(ptDust, true, px, py, pz, 1, 0.0, 0.0, 0.0, 0.0);
    }
    
    w.playSound("minecraft:entity.wither.shoot", startX, startY, startZ, 1.0, 0.5);

    var totalTicks = CONFIG.karadelik_sure_saniye * 20;
    var t = 0;
    var savedBlocks = [];
    var savedMap = {};
    var airState = mappet.createBlockState("minecraft:air", 0);
    var triggeredEntities = {};
```
