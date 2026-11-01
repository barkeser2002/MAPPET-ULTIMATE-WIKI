# chroma_trail.js — üst seviye kod

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
    "minecraft:piston": 1, "minecraft:sticky_piston": 1, "minecraft:piston_head": 1,
    "minecraft:piston_extension": 1, "minecraft:observer": 1, "minecraft:portal": 1,
    "minecraft:end_portal": 1, "minecraft:cocoa": 1
};

// Iz blogu olarak secilemez (duser, patlar, su ceker, devre tetikler)
var TRAIL_DENY = {
    "minecraft:sand": 1, "minecraft:gravel": 1, "minecraft:concrete_powder": 1, "minecraft:tnt": 1,
    "minecraft:sponge": 1, "minecraft:observer": 1, "minecraft:redstone_block": 1, "minecraft:pumpkin": 1,
    "minecraft:lit_pumpkin": 1, "minecraft:piston": 1, "minecraft:sticky_piston": 1,
    "minecraft:command_block": 1, "minecraft:chain_command_block": 1, "minecraft:repeating_command_block": 1,
    "minecraft:mob_spawner": 1, "minecraft:structure_block": 1
};

// Creative disinda iz blogu sadece bunlar olabilir
var SURVIVAL_TRAIL = {
    "blockbuster:green": 1, "blockbuster:dim_green": 1, "minecraft:wool": 1,
    "minecraft:concrete": 1, "minecraft:stained_hardened_clay": 1, "minecraft:hardened_clay": 1
};

// =====================================================================
//  YARDIMCILAR
// =====================================================================
// Not: Mappet sinif filtresi java.lang.System'a izin vermez; Date.now kullan


// Kalp atisi dunya tick'iyle olculur: sunucu donarsa tick de durur, loop
// "oldu" sanilmaz












// Iz blogu uygun mu? Uygunsa null, degilse hata metni. gm: oyuncu oyun modu














// Raw dunyadan chunk'i yukle (Mappet setBlock/getBlock yuklu olmayan
// chunk'ta sessizce hicbir sey yapmaz). Uretim sunucusunda SRG adi gecerli.
```
