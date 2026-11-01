# Noctir22.js — main() (satır 1)

[← Noctir22.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var player = c.getPlayer();
    if (!player) return;

    var world = c.getWorld();
    var pPos = player.getPosition();
    var cx = Math.floor(pPos.x);
    var cz = Math.floor(pPos.z);
    var cy = Math.floor(pPos.y); // Oyuncunun tam ayak hizası

    var airState = mappet.createBlockState("minecraft:air", 0);
    var savedBlocks = [];

    // --- 1. AŞAMA: VOID OLUŞTUR ---
    // 8 genişlik (-4 ile +4 arası) ve 100 yükseklik (cy'den başlayıp yukarı)
    for (var x = -4; x <= 4; x++) {
        for (var z = -4; z <= 4; z++) {
            for (var y = 0; y < 100; y++) { 
                var tx = cx + x;
                var ty = cy + y;
                var tz = cz + z;

                var bs = world.getBlock(tx, ty, tz);
                
                // Sadece hava olmayan ve bedrock olmayanları kaydet
                if (bs && bs.getBlockId() !== "minecraft:air" && bs.getBlockId() !== "minecraft:bedrock") {
                    savedBlocks.push({x: tx, y: ty, z: tz, s: bs});
                    world.setBlock(airState, tx, ty, tz);
                }
            }
        }
    }

    player.send("§c§l8x100 Void oluşturuldu! " + savedBlocks.length + " blok silindi.");

    // --- 2. AŞAMA: GERİ YÜKLE ---
    c.scheduleScript(80, function(ctx) {
        var w2 = ctx.getWorld();
        var cp = ctx.getPlayer();
        for (var i = 0; i < savedBlocks.length; i++) {
            var b = savedBlocks[i];
            w2.setBlock(b.s, b.x, b.y, b.z);
        }
        if (cp) cp.send("§a§lAlan eski haline döndürüldü.");
    });
}
```
