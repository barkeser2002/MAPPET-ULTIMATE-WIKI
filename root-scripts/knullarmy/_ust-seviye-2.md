# knullarmy.js — üst seviye kod

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
var SPAWN_START = 22;          // askerler bu adımdan itibaren yükselir
var DRAGON_STEPS = 70;         // ejderha uçuş süresi (adım)
var DARK_CD = 1200;            // Karanlık Çökmesi bekleme (tick, 1200 = 60 sn)
var DARK_RANGE = 30;           // Karanlık Çökmesi menzili
// renkler (0..1 RGB)
var C_RED   = [0.85, 0.02, 0.05];
var C_BLACK = [0.02, 0.00, 0.03];
var C_WHITE = [0.95, 0.95, 1.00];
// deri zırh renkleri (int)
var BLACK = 1052688;
var DRED = 5505024;
var TYPES = {
    soldier: {
        entity: "husk", name: "\u00a74Karanl\u0131k Asker", show: false,
        hp: 30, speed: 0.27, dmg: 5, kb: 0.2, weapon: "iron_sword",
        boots: leather("boots", BLACK), legs: leather("leggings", BLACK),
        chest: leather("chestplate", DRED), head: leather("helmet", BLACK)
    },
    hunter: {
        entity: "husk", name: "\u00a7cAv\u0131 Simbiyot", show: false,
        hp: 20, speed: 0.36, dmg: 4, kb: 0.0, weapon: "stone_sword",
        boots: leather("boots", BLACK), legs: leather("leggings", BLACK),
        chest: "{}", head: "{}"
    },
    brute: {
        entity: "wither_skeleton", name: "\u00a74\u00a7lKaranl\u0131k Muhaf\u0131z", show: true,
        hp: 60, speed: 0.25, dmg: 10, kb: 0.8, weapon: "iron_axe",
        boots: leather("boots", BLACK), legs: leather("leggings", BLACK),
        chest: leather("chestplate", BLACK), head: leather("helmet", DRED)
    }
};
// ------------------------- DURUM -------------------------------------
var armies = {};   // komutanAdı -> ordu kaydı
var looping = false;
var gt = 0;        // döngü sayacı
```
