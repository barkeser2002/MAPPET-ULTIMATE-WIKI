# ezo6.js — üst seviye kod

[← ezo6.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    [0.02, 0.88, 0.18],
    [0.25, 1.00, 0.45],
    [0.01, 0.68, 0.14],
    [0.55, 1.00, 0.62]
];
var SES = {
    yakala:  "minecraft:block.anvil.place",
    firlat:  "minecraft:entity.generic.explode",
    savur:   "minecraft:entity.player.attack.sweep",
    puskurt: "minecraft:entity.endermen.teleport"
};
var T_RED = null;
// =====================================================================
//  CUSTOMPOSE MOTORU (Gövde sabit, sadece kol veya hedef kolu havada)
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
    left_legwear: [0, -6, 0],
    right_legwear: [0, -6, 0],
    outer: [0, 4, 0]
};
var PARAMETRELER = [
    "tb", "ay", "arx", "ary", "arz",
    "bx", "by", "bz", "hx", "hy", "hz",
    "rax", "ray", "raz", "lax", "lay", "laz",
    "rlx", "rly", "rlz", "llx", "lly", "llz"
];
```
