# ezo_kiskac.js — üst seviye kod

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
    boyut:          64         // displayMorph parametresi (önceki scriptlerle aynı)
};
// Zamanlama (tick): 20 tick = 1 saniye
var T_KALDIR = 16;    // kol kalkar
var T_AKIS   = 40;    // yeşil akış hedefe ulaşır
var T_TUT    = 20;    // gövde kavranır
var T_SARMA  = 80;    // vücut yavaşça kaplanır
var T_SIKIS  = 10;    // enerji içeri çöker
var T1 = T_KALDIR;
var T2 = T1 + T_AKIS;
var T3 = T2 + T_TUT;
var T4 = T3 + T_SARMA;
var T5 = T4 + T_SIKIS;    // PATLAMA ANI
var T_SON = T5 + 18;      // kol poz animasyonunun toplam süresi
var YESIL = [
    [0.05, 1.0, 0.25], [0.02, 0.85, 0.20], [0.25, 1.0, 0.45],
    [0.02, 0.65, 0.15], [0.55, 1.0, 0.60]
];
var SES = {
    hazir:   "minecraft:entity.evocation_illager.prepare_summon",
    portal:  "minecraft:block.portal.ambient",
    tetik:   "minecraft:block.portal.trigger",
    bakis:   "minecraft:entity.endermen.stare",
    vizilti: "minecraft:block.beacon.activate",
    uğultu:  "minecraft:block.beacon.ambient",
    kavra:   "minecraft:block.anvil.place",
    bas:     "minecraft:block.note.bass",
    lanet:   "minecraft:entity.elder_guardian.curse",
    patla:   "minecraft:entity.generic.explode",
    kirBlok: "minecraft:entity.wither.break_block",
    cam:     "minecraft:block.glass.break",
    gok:     "minecraft:entity.lightning.thunder",
    tas:     "minecraft:block.stone.break"
};
// ---- Yeşil reddust ----
var T_RED = null;
// =====================================================================
//  CUSTOMPOSE MOTORU (gönderdiğin scriptlerden)
// =====================================================================
var K_POSE = "yt_pose";
var UZUV_SIRASI = [
```
