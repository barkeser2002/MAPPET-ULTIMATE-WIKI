# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 12/13 · [önceki](main-11.md) · [sonraki](main-13.md)

```javascript
        drawSphere(px, py, pz, ORB_RADIUS * 0.3, morphGlow,   2,  pt * 0.5,   pt * 70, -pt * 45); // parlak çekirdek

        // === DÖNEN DIŞ HALKALAR ===
        ringMorphs(px, py, pz, ORB_RADIUS + 1.5, morphRing,   3, pt * 0.28, 18);
        ringMorphs(px, py, pz, ORB_RADIUS + 3.0, morphDiamond, 2, -pt * 0.2, 14);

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
        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);
            if (e.isSame(player)) continue;
            var ePos = e.getPosition();
            var edx = px - ePos.x, edy = py - (ePos.y + 0.9), edz = pz - ePos.z;
            var eDist = Math.sqrt(edx*edx + edy*edy + edz*edz);
            if (eDist > 0.01) {
```
