# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 14/15 · [önceki](main-13.md) · [sonraki](main-15.md)

```javascript
        destroySphere(px, py, pz, TUNNEL_RADIUS);
        spawnFx("smoke", px, py, pz, 40, 2.0, 2.0, 2.0, 0.03);

        // === SÜREKLİ AOE: VAKUM + ÖLDÜR ===
        var ents = world.getEntities(px, py, pz, KILL_RADIUS);
        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);
            if (e.isSame(player)) continue;
            var ePos = e.getPosition();
            var edx = px - ePos.x, edy = py - (ePos.y + 0.9), edz = pz - ePos.z;
            var eDist = Math.sqrt(edx*edx + edy*edy + edz*edz);
            if (eDist > 0.01) {
                var pull = 2.5 * (1.0 - eDist / KILL_RADIUS);
                e.addMotion((edx/eDist)*pull, (edy/eDist)*pull + 0.1, (edz/eDist)*pull);
                e.setFallDistance(0);
                spawnFx("largeexplode", ePos.x, ePos.y + 1, ePos.z, 1, 0, 0, 0, 0.1);
                if (eDist <= CORE_RADIUS) e.kill();
                else e.damage(DAMAGE_OUTER);
            }
        }

        // === HER 20 BLOKTA BİR DEV PATLAMA ===
        if (dist >= nextExplodeDist) {
            trailExplosion(ctx, px, py, pz);
            nextExplodeDist += EXPLODE_EVERY;
        }

        // === İLERLEME SESİ ===
        if (pt % 2 === 0) world.playSound("minecraft:entity.wither.shoot", px, py, pz, VOL_AMB * 1.5, 0.4);

        // === SON: trail bitti → fade + iyileşme ===
        if (dist >= MAX_DIST) {
            // Hafif sönümlenme
```
