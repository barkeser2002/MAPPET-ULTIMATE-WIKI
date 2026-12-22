# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 2/17 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
    INCOME_CAP_HOURS: 48,     // Çevrimdışıyken en fazla bu kadar saatlik gelir birikir
    MAX_FACTIONS: 16,
    MAX_MEMBERS: 20,
    SOUNDS: true
};
var VERSION = "1.0";
// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
var SS = "\u00a7";
// ---------------------------------------------------------------------
//  ARAZİ VE HARİTA ÜRETİMİ (tohumdan, herkes için aynı)
// ---------------------------------------------------------------------
var TERRAIN = {
    deniz: { name: "Deniz", top: 0x2f78bd, bot: 0x1c5390, inc: 0, def: 1.0, land: false },
    ova: { name: "Ova", top: 0x74b35a, bot: 0x4f8c3e, inc: 14, def: 1.0, land: true },
    orman: { name: "Orman", top: 0x4d9247, bot: 0x2e6a2d, inc: 10, def: 1.1, land: true },
    dag: { name: "Da\u011f", top: 0x9aa0ae, bot: 0x6a7080, inc: 8, def: 1.35, land: true },
    col: { name: "\u00c7\u00f6l", top: 0xe0c477, bot: 0xb9984f, inc: 6, def: 0.95, land: true },
    kar: { name: "Kar", top: 0xe8f1f9, bot: 0xbccfe0, inc: 7, def: 1.1, land: true }
};
var NAME_A = [
    "K\u0131z\u0131l", "G\u00f6lge", "Alt\u0131n", "Demir", "Y\u0131ld\u0131z", "Ejder", "Kara", "Mavi", "Buz", "Ate\u015f",
    "G\u00fcm\u00fc\u015f", "Kadim", "F\u0131rt\u0131na", "Ay", "G\u00fcne\u015f", "Z\u00fcmr\u00fct", "Kuzey", "G\u00fcney", "Do\u011fu", "Bat\u0131"
];
var NAME_B = {
    ova: ["Ova", "Vadi", "\u00c7ay\u0131r", "Yayla"],
    orman: ["Orman", "Koru", "Ormanl\u0131k", "\u00c7al\u0131l\u0131k"],
    dag: ["Da\u011f", "Zirve", "Kayal\u0131k", "Ge\u00e7it"],
    col: ["\u00c7\u00f6l", "Kumul", "Vaha", "Mesa"],
    kar: ["Buzul", "Tundra", "Karl\u0131k", "Doruk"],
```
