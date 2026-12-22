# patlamakuvveti.js — doSonicClap() (satır 64)

[← patlamakuvveti.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](doSonicClap.md)

```javascript
    for (var bx = -RADIUS; bx <= RADIUS; bx++)
    {
        for (var by = -RADIUS; by <= RADIUS; by++)
        {
            for (var bz = -RADIUS; bz <= RADIUS; bz++)
            {
                if (bx * bx + by * by + bz * bz > RADIUS * RADIUS)
                {
                    continue; // küre dışında kalan köşeleri atla
                }

                var wx = cx + bx;
                var wy = cy + by;
                var wz = cz + bz;

                var block = world.getBlock(wx, wy, wz);

                if (block === null || block.isAir())
                {
                    continue;
                }

                savedBlocks.push({
                    x: wx,
                    y: wy,
                    z: wz,
                    id: block.getBlockId(),
                    meta: block.getMeta()
                });

                world.removeBlock(wx, wy, wz);
            }
        }
    }

    // Kaydedilen blok listesini aynı context üzerinden ileriye taşıyoruz
    c.setValue("clapBlocks", savedBlocks);

    c.send("§cSonic clap patladı! §7(" + savedBlocks.length + " blok, 20 saniye sonra geri gelecek)");

    // ---- 4) Script başlangıcından itibaren TAM 20 saniyede blokları geri getir ----
    // Şu an script başlangıcından CLAP_DELAY kadar zaman geçmiş durumda,
    // o yüzden kalan süreyi (RESTORE_DELAY - CLAP_DELAY) bekliyoruz.
    c.scheduleScript(RESTORE_DELAY - CLAP_DELAY, function (ctx)
    {
        restoreBlocks(ctx);
    });
}
```
