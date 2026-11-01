# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 11/13 · [önceki](main-10.md) · [sonraki](main-12.md)

```javascript
                var la = Math.random() * Math.PI * 2;
                var ld = 1.5 + Math.random() * 3.0;
                spawnFx("fireworksSpark",
                    cx + Math.cos(la) * ld, cy + (Math.random() - 0.5) * 3.5, cz + Math.sin(la) * ld,
                    6, 0.05, 0.05, 0.05, 0.15);
            }
            world.playSound("minecraft:entity.firework.blast", cx, cy, cz, 1.2, 2.0);
        }

        // === AMBIENT ===
        if (t % 8 === 0) {
            var pitch = 0.5 + progress * 1.5;
            world.playSound("minecraft:block.portal.ambient", cx, cy, cz, VOL_AMB, pitch);
            player.playStaticSound("minecraft:block.beacon.ambient", 0.8, pitch);
        }

        t++;
        ctx.scheduleScript(1, chargeLoop);
    }

    // =================================================================
    // AŞAMA 2 — DEV MOR KÜRE: ilerler, deler, HER 20 BLOKTA PATLAR
    // =================================================================
    var pt  = 0;
    var px  = cx, py  = cy, pz  = cz;
    var lpx = cx, lpy = cy, lpz = cz;
    var nextExplodeDist = EXPLODE_EVERY;

    function purpleLoop(ctx) {
        lpx = px; lpy = py; lpz = pz;
        px += lookX * FLIGHT_SPEED;
        py += lookY * FLIGHT_SPEED;
        pz += lookZ * FLIGHT_SPEED;
        var dist = pt * FLIGHT_SPEED;

        // === BİNA BOYUTU ÇOK KATMANLI KÜRE ===
        drawSphere(px, py, pz, ORB_RADIUS,       morphPurple, 3,  pt * 0.25,  pt * 30,  pt * 20); // dış mor kabuk
        drawSphere(px, py, pz, ORB_RADIUS * 0.6, morphCore,   3, -pt * 0.3,  -pt * 25,  pt * 15); // orta obsidyen
```
