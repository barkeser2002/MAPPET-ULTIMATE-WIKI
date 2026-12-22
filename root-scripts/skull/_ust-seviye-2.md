# skull.js — üst seviye kod

[← skull.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
//  # kemik   r kizil goz par\u0131ltisi   . bos
var SKULL = [
    "....########....",
    "..############..",
    ".##############.",
    ".##############.",
    "################",
    "###....##....###",
    "###....##....###",
    "###.rr.##.rr.###",
    "###.rr.##.rr.###",
    "################",
    ".######..######.",
    "..############..",
    "...##########...",
    "...#.##..##.#...",
    "...#.##..##.#...",
    "....########...."
];
// formasyon: sag (+), yukari, geri (oyuncunun arkasi)
var FORM = [
    { r: 0.0, u: 3.7, b: 3.4 },
    { r: -3.1, u: 2.9, b: 3.0 },
    { r: 3.1, u: 2.9, b: 3.0 },
    { r: -5.8, u: 2.0, b: 2.2 },
    { r: 5.8, u: 2.0, b: 2.2 }
];
var SKULL_STEP = 0.16;               // kafatasi piksel araligi (blok)
var SK_EVERY = [0, 8, 6, 4];         // kafatasi yenileme (tick)  [kalite 1..3]
var BEAM_EVERY = [0, 6, 4, 4];       // isin yenileme (tick)
var BEAM_STEP = [0, 0.8, 0.55, 0.4]; // isin parcacik araligi (blok)
// ---------------------------------------------------------------- GUI cizimi
var GOLD = 0xc9a227, GOLD_L = 0xffe14d, BONE = 0xf5ead0;
```
