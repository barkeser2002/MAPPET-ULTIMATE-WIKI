# ezoic_viltrumite.js — spawnSafeFB() (satır 87)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnSafeFB(ctx, x, y, z, blockId, meta, vx, vy, vz) {
    try {
        var w = ctx.getWorld();
        var nbt = mappet.createCompound(
            '{Block:"' + blockId + '",Data:' + meta +
            ',Time:1,DropItem:0b,HurtEntities:0b,NoGravity:1b}'
        );
        var fb = w.spawnEntity("minecraft:falling_block", x, y, z, nbt);
        if (!fb) return;
        fb.addMotion(vx, vy, vz);
        (function(e) {
            ctx.scheduleScript(FB_LIFETIME, function() { try { e.remove(); } catch(ex){} });
        })(fb);
    } catch (e) {}
}
```
