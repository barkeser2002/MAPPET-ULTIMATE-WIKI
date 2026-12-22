# seismic.js — scheduleColumn() (satır 82)

[← seismic.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](scheduleColumn.md)

```javascript
        for (var d = 0; d < DEPTH; d++)
        {
            var by = groundY - d;
            var oldBlock = w.getBlock(x, by, z);

            savedBlocks.push({ y: by, block: oldBlock });
            w.setBlock(x, by, z, mappet.createBlockState("minecraft:air", 0));
        }

        // --- 15 saniye sonra bu sütunu eski haline getir ---
        ev.scheduleScript(RESTORE_DELAY, function(ev2)
        {
            var w2 = ev2.getWorld();
            if (!w2) return;

            for (var s = 0; s < savedBlocks.length; s++)
            {
                w2.setBlock(x, savedBlocks[s].y, z, savedBlocks[s].block);
            }
        });
    });
}
```
