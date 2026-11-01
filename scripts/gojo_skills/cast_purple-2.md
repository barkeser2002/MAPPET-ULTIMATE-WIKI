# gojo_skills.js — cast_purple() (satır 463)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/14 · [önceki](cast_purple.md) · [sonraki](cast_purple-3.md)

```javascript
    var morphPurple  = orbMorph("https://share.bariskeser.com/gojo/limitless_purple.png");
    // Dev küre / halka / enkaz: vanilla bloklar (sağlam görsel hacim)
    var morphPurpur  = mappet.createMorph('{Name:"block",Block:"minecraft:purpur_block"}');
    var morphCore    = mappet.createMorph('{Name:"block",Block:"minecraft:obsidian"}');
    var morphRing    = mappet.createMorph('{Name:"block",Block:"minecraft:sea_lantern"}');
    var morphDiamond = mappet.createMorph('{Name:"block",Block:"minecraft:diamond_block"}');
    var morphGlow    = mappet.createMorph('{Name:"block",Block:"minecraft:glowstone"}');
    var morphMagma   = mappet.createMorph('{Name:"block",Block:"minecraft:magma"}');
    var morphGravel  = mappet.createMorph('{Name:"block",Block:"minecraft:gravel"}');
    var morphCobble  = mappet.createMorph('{Name:"block",Block:"minecraft:cobblestone"}');
    var airState     = mappet.createBlockState("minecraft:air", 0);

    var debrisMorphs = [morphGravel, morphCobble, morphMagma, morphRing, morphCore, morphGlow];

    // ---------- Yardımcı: partikül ----------
    function spawnFx(name, x, y, z, n, dx, dy, dz, spd) {
        try {
            var ty = mappet.getParticleType(name);
            if (ty) world.spawnParticles(ty, true, x, y, z, n, dx, dy, dz, spd);
        } catch (e) {}
    }

    // ---------- Yardımcı: custom-tekstür orb (çapraz billboard) ----------
    // 3 dik düzlem → tekstür her açıdan görünür (billboard derdi yok).
    function orbSprite(m, x, y, z, exp, spin) {
        world.displayMorph(m, exp, x, y, z, spin,       0,  96, null);
```
