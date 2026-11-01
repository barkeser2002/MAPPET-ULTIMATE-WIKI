# pirt2.js — runOrbit() (satır 81)

[← pirt2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](runOrbit-2.md)

```javascript
function runOrbit(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) {
        return; 
    }

    var world = c.getWorld();
    var tick = c.getValue("tick");

    var pos = player.getPosition();
    var tFactor = tick / SPELL_CONFIG.ORBIT_TICKS; // 0.0 -> 1.0

    // Yüksek yoğunluklu efsanevi sarmal (24 alt-tick ile partikül miktarı ekstrem düzeyde artırıldı - ÇOK FAZLA!)
    for (var k = 0; k < 24; k++) {
        var subTick = tick + k / 24;
        var subT = subTick / SPELL_CONFIG.ORBIT_TICKS;
        if (subT > 1.0) subT = 1.0;

        // Genişliği 5.5 blok yarıçapa çıkarıldı, havadan sarmal çizerek oyuncunun kalbine iner
        var radius = 5.5 * (1.0 - subT) + 0.1;
        var angle = subTick * SPELL_CONFIG.ORBIT_ROTATION_SPEED; // Dönüş hızı kasırga katsayısına bağlandı

        // Oyuncunun başının 4.5 blok yukarısından başlayıp vücuduna iner
        var py = pos.y + (4.5 * (1.0 - subT)) + 1.0;

        // Birinci Sarmal Kanalı (Siyah fallingdust yoğunluğu ve yayılımı ekstrem düzeyde artırıldı!)
        var px1 = pos.x + radius * Math.cos(angle);
        var pz1 = pos.z + radius * Math.sin(angle);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_1, px1, py, pz1, 8, 0.28, 0.28, 0.28, 0.05);
        spawnSpellParticle(world, SPELL_CONFIG.PARTICLE_AURA_3, px1, py, pz1, 5, 0.22, 0.22, 0.22, 0.02);

        // İkinci Sarmal Kanalı (180 derece kayık - ektrem yoğunlukta kalınlaştırılmış siyah sarmal)
        var px2 = pos.x + radius * Math.cos(angle + Math.PI);
        var pz2 = pos.z + radius * Math.sin(angle + Math.PI);
```
