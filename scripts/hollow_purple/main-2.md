# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 2/15 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
    // ---------- Morph'lar ----------
    var morphBlue    = mappet.createMorph('{Name:"block",Block:"minecraft:lapis_block"}');
    var morphRed     = mappet.createMorph('{Name:"block",Block:"minecraft:redstone_block"}');
    var morphPurple  = mappet.createMorph('{Name:"block",Block:"minecraft:purpur_block"}');
    var morphCore    = mappet.createMorph('{Name:"block",Block:"minecraft:obsidian"}');
    var morphRing    = mappet.createMorph('{Name:"block",Block:"minecraft:sea_lantern"}');
    var morphDiamond = mappet.createMorph('{Name:"block",Block:"minecraft:diamond_block"}');
    var morphGlow    = mappet.createMorph('{Name:"block",Block:"minecraft:glowstone"}');
    var morphMagma   = mappet.createMorph('{Name:"block",Block:"minecraft:magma"}');
    var morphGravel  = mappet.createMorph('{Name:"block",Block:"minecraft:gravel"}');
    var morphCobble  = mappet.createMorph('{Name:"block",Block:"minecraft:cobblestone"}');
    var airState     = mappet.createBlockState("minecraft:air", 0);

    var debrisMorphs = [morphGravel, morphCobble, morphMagma, morphRing, morphCore, morphGlow];

    // ---------- Yardımcı: partikül ----------
    function spawnFx(name, x, y, z, n, dx, dy, dz, spd) {
        try {
            var ty = mappet.getParticleType(name);
            if (ty) world.spawnParticles(ty, true, x, y, z, n, dx, dy, dz, spd);
        } catch (e) {}
    }

    // ---------- Yardımcı: BLOKLARDAN DEV KÜRE (kabuk) ----------
    // Enlem-boylam ızgarasıyla içi boş küre çizer; spin ile döner.
```
