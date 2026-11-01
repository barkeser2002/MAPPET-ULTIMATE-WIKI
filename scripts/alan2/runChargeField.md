# alan2.js — runChargeField() (satır 81)

[← alan2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](runChargeField-2.md)

```javascript
function runChargeField(c) {
    var player = c.getSubject();
    if (player === null) return;

    var world = c.getWorld();
    var tick = c.getValue("tick");
    var cx = c.getValue("centerX");
    var cy = c.getValue("centerY");
    var cz = c.getValue("centerZ");

    var maxRadius = AREA_CONFIG.MAX_RADIUS;
    var chargeTicks = AREA_CONFIG.CHARGE_TICKS;

    var t = tick / chargeTicks; // 0.0 -> 1.0
    var currentRadius = 1.0 + (maxRadius - 1.0) * t;

    var layers = AREA_CONFIG.HEIGHT_LAYERS;
    var spacing = AREA_CONFIG.HEIGHT_SPACING;

    // Dikey katmanlar boyunca büyülü çemberleri çiz (3D Hacim)
    for (var h = 0; h < layers; h++) {
        var py = cy + 0.15 + (h * spacing);

        // 1. DIŞ DAİRE (Saat Yönünde Dönen Siyah Çember)
        var outerCount = Math.floor(currentRadius * 12.0);
        if (outerCount < 24) outerCount = 24;

        for (var i = 0; i < outerCount; i++) {
            // Dönüş açısı (Her katmana spiral/burgu efekti için hafif kayma eklenmiştir: + h * 0.2)
            var angle = (i / outerCount) * 2.0 * Math.PI + (tick * 0.15) + (h * 0.2);
            
            var px = cx + currentRadius * Math.cos(angle);
            var pz = cz + currentRadius * Math.sin(angle);

            // Dış çemberde kalın siyah düşen tozlar ve hafif duman (Performans için adet optimize edildi)
            spawnAreaParticle(world, AREA_CONFIG.PARTICLE_OUTER, px, py, pz, 1, 0.03, 0.06, 0.03, 0);
            if (Math.random() < 0.25) {
                spawnAreaParticle(world, "smoke", px, py, pz, 1, 0.03, 0.03, 0.03, 0);
            }
        }
```
