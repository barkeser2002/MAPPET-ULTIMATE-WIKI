# ezo2.js — hafifPatlama() (satır 124)

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
function hafifPatlama(ctx, pl, cx, cy, cz) {
    if (CONFIG.kirmaYaricap > 0) {
        var w = ctx.getWorld();
        var air = mappet.createBlockState("minecraft:air", 0);
        var r = CONFIG.kirmaYaricap, r2 = r * r;
        for (var x = Math.floor(cx - r); x <= Math.floor(cx + r); x++) {
            for (var y = Math.floor(cy - 1); y <= Math.floor(cy + 1); y++) {
                for (var z = Math.floor(cz - r); z <= Math.floor(cz + r); z++) {
                    var dx = x + 0.5 - cx, dy = y + 0.5 - cy, dz = z + 0.5 - cz;
                    if (dx * dx + dy * dy + dz * dz > r2) continue;
                    try {
                        var bs = w.getBlock(x, y, z), id = String(bs.getBlockId());
                        if (id === "minecraft:air" || id === "minecraft:bedrock" || id === "minecraft:barrier") continue;
                        if (w.getTileEntity(x, y, z) !== null) continue;
                        w.setBlock(air, x, y, z);
                        geriYukle(ctx, x, y, z, bs);
                    } catch (e) {}
                }
            }
        }
    }

    if (CONFIG.hasar > 0 || CONFIG.geriItme > 0) {
        var ww = ctx.getWorld();
        var ents = ww.getEntities(cx, cy, cz, 3.5);
        for (var i = 0; i < ents.size(); i++) {
            var e = ents.get(i);
            if (e.isSame(pl) || !e.isLivingBase()) continue;
            var ep = e.getPosition();
            var dx = ep.x - cx, dz = ep.z - cz;
            var d = Math.sqrt(dx * dx + dz * dz);
            if (d < 0.1) { dx = 1; dz = 0; d = 1; }
            if (CONFIG.hasar > 0) e.damage(CONFIG.hasar);
            if (CONFIG.geriItme > 0) e.addMotion((dx / d) * CONFIG.geriItme, 0.25, (dz / d) * CONFIG.geriItme);
        }
    }
}
```
