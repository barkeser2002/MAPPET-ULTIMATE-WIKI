# ezo_kiskac.js — patlat() (satır 156)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function patlat(c, cx, cy, cz, r) {
    var w = c.getWorld(), air = mappet.createBlockState("minecraft:air", 0), r2 = r * r;
    for (var x = Math.floor(cx - r); x <= Math.floor(cx + r); x++) {
        for (var y = Math.floor(cy - r); y <= Math.floor(cy + r); y++) {
            for (var z = Math.floor(cz - r); z <= Math.floor(cz + r); z++) {
                var dx = x + 0.5 - cx, dy = y + 0.5 - cy, dz = z + 0.5 - cz;
                if (dx * dx + dy * dy + dz * dz > r2) continue;
                try {
                    var bs = w.getBlock(x, y, z), id = bs.getBlockId();
                    if (id === "minecraft:air" || id === "minecraft:bedrock" || id === "minecraft:barrier") continue;
                    if (w.getTileEntity(x, y, z) !== null) continue;
                    w.setBlock(air, x, y, z);
                    geriYukle(c, x, y, z, bs);
                } catch (e) {}
            }
        }
    }
}
```
