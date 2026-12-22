# bifrost.js — zeminParcala() (satır 167)

[← bifrost.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// KALICI YANIK IZI (sutun kapandiginda bir kez calisir, kaldirilmaz)
// ============================================================================
// ============================================================================
// ZEMIN PARCALANMA (minik kirilma efekti - GERCEK BLOK KOYMAZ, sadece parcacik)
// ============================================================================
function zeminParcala(world, cx, cy, cz) {
    var gy = Math.floor(cy);

    // Zeminde hangi blok varsa onun kirilma dokusunu kullanmaya calis
    var blockName = null;
    try { blockName = world.getBlock(Math.floor(cx), gy - 1, Math.floor(cz)).getRegistryName(); } catch (e1) {}

    var pCrack = null;
    try {
        if (blockName) {
            pCrack = mappet.getBlockParticle(blockName); // varsa dogru dokuyu verir
        }
    } catch (e2) {}
    if (pCrack === null) {
        try { pCrack = mappet.getParticleType("blockcrack"); } catch (e3) {}
    }

    for (var i = 0; i < CRACK.COUNT; i++) {
        var ang = Math.random() * 2.0 * Math.PI;
        var dist = Math.random() * CRACK.RADIUS;
        var px = cx + dist * Math.cos(ang);
        var pz = cz + dist * Math.sin(ang);
        var py = gy + 0.1;

        if (pCrack !== null) {
            try {
                world.spawnParticles(pCrack, true, px, py, pz, 1, 0.1, 0.05, 0.1, 0.05);
            } catch (e4) {}
        }
    }

    // hafif toz/duman dokunuşu (opsiyonel, gerceklik katmak icin)
    var pSmoke = null;
    try { pSmoke = mappet.getParticleType("smoke"); } catch (e5) {}
    if (pSmoke !== null) {
        world.spawnParticles(pSmoke, true, cx, gy + 0.2, cz, 8, 0.6, 0.05, 0.6, 0.01);
    }
}
```
