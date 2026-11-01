# gojo_skills.js — cast_purple() (satır 463)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 13/14 · [önceki](cast_purple-12.md) · [sonraki](cast_purple-14.md)

```javascript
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
        if (pt % 2 === 0) world.playSound("projectjjk:whoosh_vortex", px, py, pz, VOL_AMB * 1.5, 0.8);

        // === SON: trail bitti → fade + iyileşme ===
        if (dist >= MAX_DIST) {
            world.playSound("minecraft:entity.enderman.teleport", px, py, pz, VOL_BIG, 0.1);
            world.playSound("projectjjk:implode",                 px, py, pz, VOL_BIG, 1.0);
            spawnFx("largesmoke", px, py, pz, 200, 4.0, 4.0, 4.0, 0.08);
            spawnFx("endRod",     px, py, pz, 100, 2.0, 2.0, 2.0, 0.7);
            // 80 tick (4 sn) sonra dalga dalga geri yükle
            ctx.scheduleScript(80, function(c2) { restoreBatch(c2, 0); });
            return;
        }
```
