# ezoickalkan.js — spawnSafeFallingBlockAndSuck() (satır 114)

[← ezoickalkan.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnSafeFallingBlockAndSuck(ctx, cx, cy, cz, x, y, z, blockId, meta) {
    var w = ctx.getWorld();
    var fb = null;
    try {
        var nbt = mappet.createCompound(
            '{Block:"' + blockId + '",Data:' + meta +
            ',Time:1,DropItem:0b,HurtEntities:0b,NoGravity:1b}'
        );
        fb = w.spawnEntity("minecraft:falling_block", x, y, z, nbt);
    } catch (e) { fb = null; }
    
    if (!fb) return;

    var dx = cx - x;
    var dy = cy - y;
    var dz = cz - z;
    var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
    
    // Saniyede 1 block hizi ile merkeze dogsru ucsun (hizli olsun)
    var speed = 1.0; 
    if (dist < 0.1) dist = 0.1;
    
    var ticksToReach = Math.ceil(dist / speed);
    if (ticksToReach < 1) ticksToReach = 1;

    try { 
        fb.setMotion((dx/dist)*speed, (dy/dist)*speed, (dz/dist)*speed); 
    } catch (e) {}

    // Merkeze vardigi an silinmesi lazim
    (function (entity) {
        ctx.scheduleScript(ticksToReach, function () {
            try { entity.remove(); } catch (e) {}
        });
    })(fb);
}
```
