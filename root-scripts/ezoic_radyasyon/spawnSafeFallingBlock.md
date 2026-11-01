# ezoic_radyasyon.js — spawnSafeFallingBlock() (satır 87)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnSafeFallingBlock(ctx, x, y, z, blockId, meta, vx, vy, vz) {
    var w = ctx.getWorld();
    var fb = null;
    try {
        var nbt = mappet.createCompound(
            '{Block:"' + blockId + '",Data:' + meta +
            ',Time:1,DropItem:0b,HurtEntities:0b,NoGravity:1b}'
        );
        fb = w.spawnEntity("minecraft:falling_block", x, y, z, nbt);
    } catch (e) { fb = null; }
    if (!fb) {
        // Fallback — raw spawn başarısız olursa atlama (gravity'li olanı spawn etmiyoruz
        // çünkü temizlenmesi garanti değil)
        return null;
    }
    try { fb.addMotion(vx, vy, vz); } catch (e) {}
    (function (entity) {
        ctx.scheduleScript(FB_LIFETIME, function () {
            try { entity.remove(); } catch (e) {}
        });
    })(fb);
    return fb;
}
```
