# guctasi.js — üst seviye kod

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
// ---------------------------------------------------------------- guc 4: asiri yukleme
var OV_POTIONS = ["strength", "resistance", "speed", "jump_boost", "haste"];
// ---------------------------------------------------------------- guc 5: nova
var NOVA_CHARGE = 50;
// ================================================================= TASARIM SISTEMI
var PW = 520, PH = 318;
var ACC = 0xab47bc, GOLD = 0xffc857;
// ---------------------------------------------------------------- piksel ikonlar (8x8)
var ICONS = {
    gem: ["...RRRR.", "..RLLRRR", ".RLLRRRR", "RLLRRRRR", "RRRRRRDR", ".RRRRDD.", "..RRDD..", "...DD..."],
    fist: ["..RRRR..", ".RLLLRR.", "RLLLLRRD", "RLRRRRRD", "RLRLRLRD", ".RRRRRD.", "..RRRD..", "...DD..."],
    beam: ["........", "..R.....", "RRRRRRRR", "LLLLLLLL", "WWWWWWWW", "LLLLLLLL", "RRRRRRRR", "..R....."],
    slam: ["...L....", "..L.L...", "RRRRRRRR", "D.RR.RRD", "..D..D..", ".D....D.", "D......D", "........"],
    bolt: ["...RRR..", "..RRR...", ".RRR....", "RRRRRR..", "..RRR...", ".RRR....", "RR......", "R......."],
    nova: ["R..R..R.", ".R.R.R..", "..RRR...", "RRRWRRR.", "..RRR...", ".R.R.R..", "R..R..R.", "........"],
    gear: ["...RR...", ".R.RR.R.", "..RRRR..", "RRR..RRR", "RRR..RRR", "..RRRR..", ".R.RR.R.", "...RR..."],
    book: ["RRRRRRR.", "RLLLLLRD", "RLWWWLRD", "RLLLLLRD", "RLWWWLRD", "RLLLLLRD", "RRRRRRRD", ".DDDDDD."]
};
// ---------------------------------------------------------------- cerceve, kenar cubugu
var TABS = [
    {id: "stone", n: "Ta\u015f", ic: "gem"},
    {id: "powers", n: "G\u00fc\u00e7ler", ic: "fist"},
    {id: "set", n: "Ayarlar", ic: "gear"},
    {id: "guide", n: "Rehber", ic: "book"}
];
```
