# denemeke.js — dodgeUygula() (satır 70)

[← denemeke.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dodgeUygula-2.md)

```javascript
// ============================================================================
// DODGE: hasari sil + yana isinla
// ============================================================================
function dodgeUygula(oyuncu, states) {
    // Hasari/sarsintiyi sil, cani fulle
    try {
        var mc = oyuncu.getMinecraftEntity();
        if (mc !== null) {
            mc.field_70172_ad = 20;
            mc.field_70737_aN = 0;
            mc.field_70159_w = 0;
            mc.field_70181_x = 0;
            mc.field_70179_y = 0;
            mc.func_70606_e(mc.func_110138_aP());
        }
    } catch (e) {
        try { oyuncu.setHealth(oyuncu.getMaxHealth()); } catch (e2) {}
    }

    var world = oyuncu.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations();
    var yawRad = rot.z * (Math.PI / 180);

    // Sirali yon (1 / -1)
    var son = 1;
    try { if (states.has("ss_dodge_yon")) son = states.getNumber("ss_dodge_yon"); } catch (e3) {}
    var yon = -son;
    try { states.setNumber("ss_dodge_yon", yon); } catch (e4) {}

    var sagX = Math.cos(yawRad);
    var sagZ = Math.sin(yawRad);

    var yeniX = pos.x + sagX * yon * DODGE.MESAFE;
    var yeniY = pos.y;
    var yeniZ = pos.z + sagZ * yon * DODGE.MESAFE;

    var pSmoke = mappet.getParticleType("smoke");

    try { world.playSound("minecraft:entity.endermen.teleport", pos.x, pos.y, pos.z, 1.5, 1.4); } catch (e5) {}
    try {
        if (pSmoke !== null) world.spawnParticles(pSmoke, false, pos.x, pos.y + 1.0, pos.z, 12, 0.2, 0.5, 0.2, 0.05);
    } catch (e6) {}

    oyuncu.setPosition(yeniX, yeniY, yeniZ);
```
