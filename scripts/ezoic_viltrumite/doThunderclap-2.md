# ezoic_viltrumite.js — doThunderclap() (satır 305)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](doThunderclap.md) · [sonraki](doThunderclap-3.md)

```javascript
        var width = sweepWidth * (0.5 + (d / maxDist) * 0.5);
        var pts = 5;
        for (var i = -pts; i <= pts; i++) {
            var off = (i / pts) * width;
            var px = centerX + rightX * off;
            var py = centerY;
            var pz = centerZ + rightZ * off;

            spawnFx(ww, "sweepAttack",   px, py, pz, 1, 0, 0, 0, 0);
            spawnFx(ww, "cloud",         px, py, pz, 2, 0.1, 0.05, 0.1, 0.02);
            spawnFx(ww, "fireworksSpark", px, py, pz, 1, 0.05, 0.05, 0.05, 0.01);
        }

        // Blokları kır (sweep yolundaki 3 blok genişliğinde)
        for (var bw = -2; bw <= 2; bw++) {
            for (var bh = -1; bh <= 1; bh++) {
                var bx = Math.floor(centerX + rightX * bw);
                var by = Math.floor(centerY + bh);
                var bz = Math.floor(centerZ + rightZ * bw);
                breakAndRestore(ctx, bx, by, bz);
            }
        }

        // Entity push
        var ents = ww.getEntities(centerX, centerY, centerZ, width + 1);
        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);
            if (e.isSame(p) || isEzoic(e)) continue;
            if (!e.isLivingBase()) continue;
            e.addMotion(lx * 2.5, 0.6, lz * 2.5);
            e.setFallDistance(0);
            e.damage(18);
            var ep = e.getPosition();
            spawnFx(ww, "largeexplode", ep.x, ep.y + 1, ep.z, 1, 0.2, 0.2, 0.2, 0);
        }

        // Ses
        ww.playSound("minecraft:entity.player.attack.sweep", centerX, centerY, centerZ, 2.0, 0.6 + waveD * 0.08);
        if (waveD % 2 === 0) {
```
