# bifrost.js — drawBifrostColumn() (satır 77)

[← bifrost.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](drawBifrostColumn-2.md)

```javascript
// ============================================================================
// BIFROST SUTUNU CIZIMI
// ============================================================================
function drawBifrostColumn(world, pDust, pEnd, pPortal, cx, cy, cz, tick) {
    var rot = tick * BIFROST.ROT_SPEED;
    var baseHue = (tick * BIFROST.HUE_SPEED) % 1.0;

    // 1. YERDEKI GOKKUSAGI HALKASI (statik renkler, donen)
    for (var g = 0; g < BIFROST.GROUND_RING_PTS; g++) {
        var ga = rot * 0.5 + (g / BIFROST.GROUND_RING_PTS) * 2.0 * Math.PI;
        var gx = cx + BIFROST.GROUND_RADIUS * Math.cos(ga);
        var gz = cz + BIFROST.GROUND_RADIUS * Math.sin(ga);
        var gHue = (g / BIFROST.GROUND_RING_PTS + baseHue) % 1.0;
        var gRgb = hsbToRgb(gHue, 1.0, 1.0);

        if (pDust !== null) {
            world.spawnParticles(pDust, true, gx, cy + 0.1, gz, 0, gRgb.r, gRgb.g, gRgb.b, 1);
        }
    }

    // 2. DONEN GOKKUSAGI SUTUNU (yukseklik boyunca katmanlar)
    for (var l = 0; l < BIFROST.LAYERS; l++) {
        var h = (l / BIFROST.LAYERS) * BIFROST.HEIGHT;
        var layerHue = (baseHue + l * BIFROST.HUE_HEIGHT_SHIFT) % 1.0;
        var rgb = hsbToRgb(layerHue, 1.0, 1.0);

        // yukseklige gore yaricap hafifce daralir (koni hissi)
        var r = BIFROST.RADIUS * (1.0 - 0.15 * (h / BIFROST.HEIGHT));

        for (var p = 0; p < BIFROST.RING_PTS; p++) {
            var ang = rot + (p / BIFROST.RING_PTS) * 2.0 * Math.PI + l * 0.3;
            var px = cx + r * Math.cos(ang);
            var pz = cz + r * Math.sin(ang);
            var py = cy + h;
```
