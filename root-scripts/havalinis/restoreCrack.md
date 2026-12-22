# havalinis.js — restoreCrack() (satır 192)

[← havalinis.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------------
function restoreCrack(world, job) {
    var saved = job.saved, ids = job.ids, cx = job.cx, cy = job.cy, cz = job.cz;
    var cache = {};
    for (var i = 0; i < saved.length; i += 5) {
        var x = saved[i], y = saved[i + 1], z = saved[i + 2];
        var cur = world.getBlock(x, y, z);
        if (cur !== null && !cur.isAir()) continue;   // arada biri blok koyduysa ezme
        var key = saved[i + 3] + ":" + saved[i + 4];
        if (!cache[key]) cache[key] = mappet.createBlockState(ids[saved[i + 3]], saved[i + 4]);
        try { world.setBlock(cache[key], x, y, z); } catch (e) {}
    }
    // Yarikta kalan canlilari yukari it (bogulmasinlar)
    try {
        var list = world.getEntities(cx + 0.5, cy + 1, cz + 0.5, CFG.RADIUS + 1);
        for (var j = 0; j < list.size(); j++) {
            var e = list.get(j);
            if (e === null) continue;
            var ep = e.getPosition();
            var ex = Math.floor(ep.x), ey = Math.floor(ep.y), ez = Math.floor(ep.z);
            var guard = 0;
            while (guard < 6) {
                var b1 = world.getBlock(ex, ey, ez), b2 = world.getBlock(ex, ey + 1, ez);
                if ((b1 === null || b1.isAir()) && (b2 === null || b2.isAir())) break;
                ey++; guard++;
            }
            if (guard > 0) e.setPosition(ep.x, ey, ep.z);
        }
    } catch (e) {}
    snd(world, "minecraft:block.gravel.place", cx, cy, cz, 3.0, 0.7);
    fx(world, "cloud", cx + 0.5, cy + 1, cz + 0.5, 60, CFG.RADIUS * 0.5, 0.2, CFG.RADIUS * 0.5, 0.02);
}
```
