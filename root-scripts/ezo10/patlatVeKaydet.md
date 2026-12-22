# ezo10.js — patlatVeKaydet() (satır 446)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](patlatVeKaydet-2.md)

```javascript
function patlatVeKaydet(w, cx, cy, cz, r, sahipAd) {
    var kayitliBloklar = [];
    var bx0 = Math.floor(cx), by0 = Math.floor(cy), bz0 = Math.floor(cz);
    var ir = Math.ceil(r);

    for (var dx = -ir; dx <= ir; dx++) {
        for (var dy = -ir; dy <= ir; dy++) {
            for (var dz = -ir; dz <= ir; dz++) {
                var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
                if (dist > r) continue;

                var x = bx0 + dx, y = by0 + dy, z = bz0 + dz;
                if (y < 1 || y > 250) continue;

                try {
                    var blk = w.getBlock(x, y, z);
                    if (!blk) continue;
                    var bId = String(blk.getBlockId());
                    if (!bId || bId === "minecraft:air" || bId === "minecraft:bedrock") continue;

                    var meta = 0;
                    try { meta = Number(blk.getBlockMeta()); } catch (eM) { meta = 0; }

                    kayitliBloklar.push({ x: x, y: y, z: z, id: bId, meta: meta });
                    blokKir(w, x, y, z);
                } catch (eB) {}
            }
        }
    }

    // OyuncuAdi hariç alandaki tüm canlılara 1000 hasar ver
    try {
        var ents = w.getEntities(cx, cy, cz, r + 1.5);
        for (var i = 0; i < ents.size(); i++) {
            var e = ents.get(i);
            if (!e || !e.isLivingBase()) continue;
            if (e.isPlayer() && String(e.getName()) === sahipAd) continue;

            try {
                e.damage(CONFIG.hasarMiktari);
            } catch (eDam) {}
        }
    } catch (eEnt) {}
```
