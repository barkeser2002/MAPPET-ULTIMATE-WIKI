# seismic2.js — scheduleLayer() (satır 149)

[← seismic2.js](index.md) · [← Master](../../wiki.md)

```javascript
function scheduleLayer(c, cx, cy, cz, dy, savedBlocks, smoke, cloud)
{
    var delay = Math.abs(dy) * LAYER_DELAY;

    c.scheduleScript(delay, function(ev)
    {
        var w = ev.getWorld();
        if (!w) return;

        var y = cy + dy;

        // bu yükseklikteki elips kesitinin yarıçapının karesi
        var vRatio = dy / RADIUS_V;
        var rSquaredAtY = RADIUS_H * RADIUS_H * (1 - vRatio * vRatio);

        if (rSquaredAtY <= 0) return;

        var r = Math.sqrt(rSquaredAtY);
        var ri = Math.ceil(r);

        for (var x = cx - ri; x <= cx + ri; x++)
        {
            for (var z = cz - ri; z <= cz + ri; z++)
            {
                var ddx = x - cx;
                var ddz = z - cz;

                if (ddx * ddx + ddz * ddz > rSquaredAtY) continue;

                var block = w.getBlock(x, y, z);

                if (block && block.getBlockId() !== "minecraft:air")
                {
                    savedBlocks.push({ x: x, y: y, z: z, block: block });
                    w.setBlock(x, y, z, mappet.createBlockState("minecraft:air", 0));
                }
            }
        }

        // katman parçacıkları (yükselen duman / mantar bulutu hissi)
        w.spawnParticles(smoke, true, cx + 0.5, y + 0.5, cz + 0.5, 10, r * 0.5, 0.5, r * 0.5, 0.01);

        if (dy % 4 === 0)
        {
            w.spawnParticles(cloud, true, cx + 0.5, y + 0.5, cz + 0.5, 6, r * 0.4, 0.3, r * 0.4, 0.01);
        }
    });
}
```
