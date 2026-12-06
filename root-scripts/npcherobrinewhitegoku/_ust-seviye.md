# npcherobrinewhitegoku.js — üst seviye kod

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
var CFG = {
    sablon: "herobrine_muhafiz",
    efsaneler: [],
    can: 32,
    hasar: 4,
    oyuncuVurusMesafesi: 2.8,
    tarama: 12,
    hedefMesafesi: 48,
    takipMesafesi: 48,
    tik: 5,
    hizlar: [1.20, 1.65, 2.15],
    modDusmanlari: [],
    saldiriAraligi: 20,
    hedefVurusAraligi: 12
};

var QUICK = ["follow", "rally", "hold", "guard", "retreat", "move", "patrol", "attack"];
var QUICK_NAMES = {
    follow: "Takip", rally: "Yanımda Toplan", hold: "Dur", guard: "Koru",
    retreat: "Geri Çekil", move: "Oraya Git", patrol: "Devriye", attack: "Hedefe Saldır"
};

var KEY = "codeman.npc_birligi";
var VANILLA_HOSTILES = ("zombie husk zombie_villager skeleton stray wither_skeleton spider cave_spider " +
    "creeper enderman endermite silverfish witch slime magma_cube ghast blaze guardian elder_guardian " +
    "shulker vex vindication_illager evocation_illager wither ender_dragon zombie_pigman").split(" ");
var SPEED_NAMES = ["Yürüyüş", "Hızlı", "Depar"];
var NAMES = ["Öncü I", "Öncü II", "Muhafız I", "Muhafız II"];
var MODES = {
    follow: "Takip",
    move: "Konuma ilerliyor",
    guard: "Mevziyi koruyor",
    attack: "Hedefe saldırıyor",
    retreat: "Geri çekiliyor",
    hold: "Konumu tutuyor",
    patrol: "Devriye geziyor",
    rally: "Toplanıyor",
    recall: "Geri çağrılıyor"
};
```
