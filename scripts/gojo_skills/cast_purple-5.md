# gojo_skills.js — cast_purple() (satır 463)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 5/14 · [önceki](cast_purple-4.md) · [sonraki](cast_purple-6.md)

```javascript
                    for (var i = 0; i < pts; i++) {
                        var a  = (i / pts) * Math.PI * 2;
                        var ca = Math.cos(a), sa = Math.sin(a);
                        w2.displayMorph(morph, 2,
                            ox + (rightX * ca + upX * sa) * r,
                            oy + (upY * sa) * r,
                            oz + (rightZ * ca + upZ * sa) * r,
                            a * 57.3, 0, 80, null);
                    }
                });
            })(st);
        }
    }

    // ---------- Blok kayıt + geri yükleme ----------
    var savedBlocks = [];
    var savedMap    = {};

    function destroySphere(ox, oy, oz, radius) {
        var r2   = radius * radius;
        var scan = Math.ceil(radius);
        for (var bdx = -scan; bdx <= scan; bdx++) {
            for (var bdy = -scan; bdy <= scan; bdy++) {
                for (var bdz = -scan; bdz <= scan; bdz++) {
                    if (bdx*bdx + bdy*bdy + bdz*bdz <= r2) {
                        var bxi = Math.floor(ox) + bdx;
                        var byi = Math.floor(oy) + bdy;
                        var bzi = Math.floor(oz) + bdz;
                        var key = bxi + "," + byi + "," + bzi;
                        if (!savedMap[key]) {
                            try {
                                var bs  = world.getBlock(bxi, byi, bzi);
                                var bid = bs.getBlockId();
                                if (bid !== "minecraft:air" && bid !== "minecraft:bedrock" && bid !== "minecraft:barrier") {
                                    savedBlocks.push({ x: bxi, y: byi, z: bzi, s: bs });
```
