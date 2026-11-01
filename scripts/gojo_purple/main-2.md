# gojo_purple.js — main() (satır 9)

[← gojo_purple.js](index.md) · [← Master](../../wiki.md)

Parça 2/14 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
    // ---------- 3D Morph cache -------------------------------------
    var blueMorph       = mappet.createMorph('{Name:"block",Block:"minecraft:lapis_block"}');
    var redMorph        = mappet.createMorph('{Name:"block",Block:"minecraft:redstone_block"}');
    var coreFlashMorph  = mappet.createMorph('{Name:"block",Block:"minecraft:diamond_block"}');
    var purpleMorph     = mappet.createMorph('{Name:"block",Block:"minecraft:purpur_block"}');
    var purpleCoreMorph = mappet.createMorph('{Name:"block",Block:"minecraft:obsidian"}');
    var ringMorph       = mappet.createMorph('{Name:"block",Block:"minecraft:sea_lantern"}');

    var airState = mappet.createBlockState("minecraft:air", 0);

    // ---------- Target (Vurulan Kişi) Çekme ve Dondurma Mekaniği ----
    var target = c.getObject();
    var hasTarget = (target && target.isLivingBase() && !target.isSame(player));

    if (hasTarget) {
        // Hedefi göz hizasının 5 blok önüne çek (Line of Fire / gravity well)
        var targetX = pPos.x + lookX * 5;
        var targetY = pPos.y + eyeH + lookY * 5 - 0.5;
        var targetZ = pPos.z + lookZ * 5;
        target.setPosition(targetX, targetY, targetZ);
        
        // Şarj süresince kaçamaması için Slowness ve Weakness ver
        var slowness = mappet.getPotion("slowness");
        var weakness = mappet.getPotion("weakness");
        if (slowness) target.applyPotion(slowness, 45, 10, false);
        if (weakness) target.applyPotion(weakness, 45, 10, false);
    }

    // ---------- Yardımcı: 1.12.2 Yerel Partikül Motoru -------------
    function spawnFx(particleName, x, y, z, count, dx, dy, dz, speed) {
```
