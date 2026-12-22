# athenaarena2.js — üst seviye kod

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
    "\u00d6": { b: "O", t: [".....", ".#.#."], u: null },
    "\u00dc": { b: "U", t: [".....", ".#.#."], u: null },
    "\u00c7": { b: "C", t: null, u: "..#.." },
    "\u015e": { b: "S", t: null, u: "..#.." },
    "\u011e": { b: "G", t: ["#...#", ".###."], u: null }
};
var BLANK = ".....";
var TITLE = "ATHENA STORE";
var TITLE_Y = 0;
// ---------------------------------------------------------------- bitmapler
var OWL = [
    "..XX........XX..", "..XXX......XXX..", ".XXXXXXXXXXXXXX.", "XXXXXXXXXXXXXXXX",
    "XXWWWWXXXXWWWWXX", "XWWBBWWXXWWBBWWX", "XWWBBWWOOWWBBWWX", "XXWWWWXOOXWWWWXX",
    "XXXXXXXXXXXXXXXX", "XXXYYYXXXXYYYXXX", "XXYYYYYXXYYYYYXX", ".XXYYYYYYYYYYXX.",
    ".XXXYYYYYYYYXXX.", "..XXXXYYYYXXXX..", "...XXX.XX.XXX...", "....OO....OO...."
];
var OWLC = { X: 0xe8c35a, W: 0xffffff, B: 0x101018, O: 0xff8f00, Y: 0xfff0b3 };
var ICONS = {
    all: ["###.###", "###.###", "###.###", ".......", "###.###", "###.###", "###.###"],
    acc: ["..###..", ".#####.", "#######", ".#####.", "..###..", "...#...", "......."],
    model: ["...#...", "..###..", "#######", ".#####.", "..###..", ".##.##.", "##...##"],
    fav: [".##.##.", "#######", "#######", ".#####.", "..###..", "...#...", "......."]
};
var TRI = ["....#", "...##", "..###", ".####", "#####", ".####", "..###", "...##", "....#"];
// ---------------------------------------------------------------- resim cizimi
var CACHE = {};
// ---------------------------------------------------------------- yerlesim
var CARD_W = 80, CARD_H = 106, CARD_GX = 10, CARD_GY = 6, GX0 = 120, GY0 = 64;
var D_BACK = [120, 50, 62, 16];
var D_ARL = [123, 135, 18, 36];
var D_ARR = [279, 135, 18, 36];
var D_HEART = [446, 66, 22, 20];
var D_NOTIFY = [312, 258, 156, 22];
```
