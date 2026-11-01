# gojo_purple.js — main() (satır 9)

[← gojo_purple.js](index.md) · [← Master](../../wiki.md)

Parça 8/14 · [önceki](main-7.md) · [sonraki](main-9.md)

```javascript
        }

        lastPx = px; lastPy = py; lastPz = pz;
        px += lookX * flightSpeed;
        py += lookY * flightSpeed;
        pz += lookZ * flightSpeed;

        // === ÜÇ KATMAN ANA KÜRE (her biri farklı yönde döner) ===
        world.displayMorph(purpleMorph,     3, px, py, pz,  pt * 30,  pt * 20, 96, null);
        world.displayMorph(purpleCoreMorph, 3, px, py, pz, -pt * 25,  pt * 15, 96, null);
        world.displayMorph(coreFlashMorph,  2, px, py, pz,  pt * 80, -pt * 50, 96, null);

        // === 3 ORBİTAL UYDU KÜRE (etrafında dönerler) ===
        for (var sat = 0; sat < 3; sat++) {
            var satA = (sat / 3) * Math.PI * 2 + pt * 0.5;
            var satR = 3.0;
            var sx = px + (rightX * Math.cos(satA) + upX * Math.sin(satA)) * satR;
            var sy = py + (upY * Math.sin(satA)) * satR;
            var sz = pz + (rightZ * Math.cos(satA) + upZ * Math.sin(satA)) * satR;
            world.displayMorph(purpleCoreMorph, 3, sx, sy, sz, pt * 60, pt * 30, 96, null);
            spawnFx("dragonbreath", sx, sy, sz, 10, 0.2, 0.2, 0.2, 0.02);
            spawnFx("portal",       sx, sy, sz, 8, 0.3, 0.3, 0.3, 0.4);
        }

        // === GENİŞLEYEN ŞOK HALKASI (her 3 tick) ===
        if (pt % 3 === 0) {
            spawnShockRing(px, py, pz, 4.5, ringMorph, 5, pt * 0.3);
        }

        // === İZ (TRAIL) — son adımdan şimdiye kadar 6 nokta ===
        for (var tr = 1; tr <= 6; tr++) {
            var f   = tr / 6;
            var trx = lastPx + (px - lastPx) * f;
            var tryy= lastPy + (py - lastPy) * f;
            var trz = lastPz + (pz - lastPz) * f;
```
