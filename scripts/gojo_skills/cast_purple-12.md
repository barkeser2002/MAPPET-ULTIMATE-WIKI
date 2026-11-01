# gojo_skills.js — cast_purple() (satır 463)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 12/14 · [önceki](cast_purple-11.md) · [sonraki](cast_purple-13.md)

```javascript
        drawSphere(px, py, pz, ORB_RADIUS * 0.6, morphCore,   3, -pt * 0.3,  -pt * 25,  pt * 15); // orta obsidyen
        drawSphere(px, py, pz, ORB_RADIUS * 0.3, morphGlow,   2,  pt * 0.5,   pt * 70, -pt * 45); // parlak çekirdek

        // === İKONİK CUSTOM-TEKSTÜR ORB (çapraz billboard, merkez) ===
        orbSprite(morphPurple, px, py, pz, 3,  pt * 20);
        orbSprite(morphPurple, px, py, pz, 3, -pt * 14);

        // === DÖNEN DIŞ HALKALAR ===
        ringMorphs(px, py, pz, ORB_RADIUS + 1.5, morphRing,    3,  pt * 0.28, 18);
        ringMorphs(px, py, pz, ORB_RADIUS + 3.0, morphDiamond, 2, -pt * 0.2,  14);

        // === İZ (trail) ===
        for (var tr = 1; tr <= 6; tr++) {
            var f = tr / 6.0;
            var trx = lpx + (px - lpx) * f;
            var tryy = lpy + (py - lpy) * f;
            var trz = lpz + (pz - lpz) * f;
            spawnFx("portal",       trx, tryy, trz, 35, 1.5, 1.5, 1.5, 0.4);
            spawnFx("dragonbreath", trx, tryy, trz, 30, 1.2, 1.2, 1.2, 0.05);
        }

        // === PARTİKÜL TAŞMASI ===
        spawnFx("dragonbreath", px, py, pz, 160, 3.0, 3.0, 3.0, 0.05);
        spawnFx("witchMagic",   px, py, pz,  90, 4.0, 4.0, 4.0, 0.08);
        spawnFx("portal",       px, py, pz, 110, 2.5, 2.5, 2.5, 0.4);
        spawnFx("largesmoke",   px, py, pz,  45, 2.5, 2.5, 2.5, 0.04);

        // === SÜREKLİ TÜNEL YIKIMI (deler) ===
        destroySphere(px, py, pz, TUNNEL_RADIUS);
        spawnFx("smoke", px, py, pz, 40, 2.0, 2.0, 2.0, 0.03);

        // === SÜREKLİ AOE: VAKUM + ÖLDÜR ===
        var ents = world.getEntities(px, py, pz, KILL_RADIUS);
```
