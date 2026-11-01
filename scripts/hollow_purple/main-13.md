# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 13/15 · [önceki](main-12.md) · [sonraki](main-14.md)

```javascript
        py += lookY * FLIGHT_SPEED;
        pz += lookZ * FLIGHT_SPEED;
        var dist = pt * FLIGHT_SPEED;

        // === BİNA BOYUTU ÇOK KATMANLI KÜRE ===
        drawSphere(px, py, pz, ORB_RADIUS,       morphPurple, 3,  pt * 0.25,  pt * 30,  pt * 20); // dış mor kabuk
        drawSphere(px, py, pz, ORB_RADIUS * 0.6, morphCore,   3, -pt * 0.3,  -pt * 25,  pt * 15); // orta obsidyen
        drawSphere(px, py, pz, ORB_RADIUS * 0.3, morphGlow,   2,  pt * 0.5,   pt * 70, -pt * 45); // parlak çekirdek

        // === DÖNEN DIŞ HALKALAR ===
        ringMorphs(px, py, pz, ORB_RADIUS + 1.5, morphRing,   3, pt * 0.28, 18);
        ringMorphs(px, py, pz, ORB_RADIUS + 3.0, morphDiamond, 2, -pt * 0.2, 14);

        // === İZ (trail) ===
        for (var tr = 1; tr <= 6; tr++) {
            var f = tr / 6.0;
            var trx = lpx + (px - lpx) * f;
            var tryy = lpy + (py - lpy) * f;
            var trz = lpz + (pz - lpz) * f;
            spawnFx("portal",       trx, tryy, trz, 35, 1.5, 1.5, 1.5, 0.4);
            spawnFx("dragonbreath", trx, tryy, trz, 30, 1.2, 1.2, 1.2, 0.05);
        }

        // === PARTİKÜL TAŞMASI ===
        spawnFx("dragonbreath", px, py, pz, 160, 3.0, 3.0, 3.0, 0.05);
        spawnFx("witchMagic",   px, py, pz,  90, 4.0, 4.0, 4.0, 0.08);
        spawnFx("portal",       px, py, pz, 110, 2.5, 2.5, 2.5, 0.4);
        spawnFx("largesmoke",   px, py, pz,  45, 2.5, 2.5, 2.5, 0.04);

        // === SÜREKLİ TÜNEL YIKIMI (deler) ===
```
