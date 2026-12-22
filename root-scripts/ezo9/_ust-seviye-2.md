# ezo9.js — üst seviye kod

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
    iskeletMesafe:     7.5,       // iskeletin karşıya fırlatılma mesafesi
    iskeletBoyut:      64,
    boyut:             64
};
var ISKELET_SNBT = '{Name:"minecraft:skeleton",Scale:1.0f,ForcedSettings:0b,EntityData:{PersistenceRequired:0b,AbsorptionAmount:0.0f,UpdateBlocked:0b}}';
var BAYGIN_SNBT  = '{Pose:"sleeping",Name:"blockbuster.fred",ForcedSettings:0b}';
var YESIL = [
    [0.04, 1.00, 0.22],
    [0.02, 0.88, 0.18],
    [0.25, 1.00, 0.45],
    [0.01, 0.68, 0.14],
    [0.55, 1.00, 0.62]
];
var SES = {
    tp:       "minecraft:entity.endermen.teleport",
    kilit:    "minecraft:block.anvil.place",
    enerji:   "minecraft:block.beacon.ambient",
    hazir:    "minecraft:entity.evocation_illager.prepare_summon",
    sapla:    "minecraft:entity.player.attack.crit",
    cikarma:  "minecraft:entity.wither.break_block",
    dusme:    "minecraft:block.stone.fall",
    firlat:   "minecraft:entity.player.attack.sweep",
    patlama:  "minecraft:entity.generic.explode",
    bas:      "minecraft:block.note.bass"
};
var T_RED = null;
// =====================================================================
//  CUSTOMPOSE MOTORU
// =====================================================================
var UZUV_SIRASI = [
    "anchor", "body", "head",
    "left_arm", "right_arm",
    "left_leg", "right_leg",
    "bodywear", "left_armwear", "right_armwear",
    "left_legwear", "right_legwear", "outer"
];
var ALEX_P = {
    anchor: [0, 16, 0],
    body: [0, 8, 0],
    head: [0, 8, 0],
    left_arm: [5.5, -2, 0],
    right_arm: [-5.5, -2, 0],
    left_leg: [2, -12, 0],
    right_leg: [-2, -12, 0],
    bodywear: [0, -6, 0],
    left_armwear: [0, -4, 0],
    right_armwear: [0, -4, 0],
```
