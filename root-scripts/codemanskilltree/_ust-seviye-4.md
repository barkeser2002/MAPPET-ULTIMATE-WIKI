# codemanskilltree.js — üst seviye kod

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 4/11 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
var DALLAR = {
    day: { ad: "DAYANIKLILIK", kisa: "DAYANIK", col: 0xffe58a3a },
    kuv: { ad: "KUVVET",       kisa: "KUVVET",  col: 0xffd9453f },
    kaz: { ad: "KAZI & HIZ",   kisa: "KAZI",    col: 0xffe5b842 },
    kor: { ad: "KORKU",        kisa: "KORKU",   col: 0xff6fd16f },
    gol: { ad: "GOLGE",        kisa: "GOLGE",   col: 0xffa26bea },
    rit: { ad: "RITUEL",       kisa: "RITUEL",  col: 0xffd75bd7 }
};
// Halka sirasi: ust yetenek ciftleri yan yana (day+kuv, kaz+kor, gol+rit).
// 8. ve 9. seviye, siradaki dalin 6. / 7. seviyesini de ister.
var SIRA = ["day", "kuv", "kaz", "kor", "gol", "rit"];
var SEKMELER = ["day", "kuv", "kaz", "kor", "gol", "rit", "kadim", "harita"];
var SEKME_AD = { kadim: "KADIM", harita: "HARITA" };

// 9x9 piksel ikonlar
var GLIF = {
    skull:  [".#######.", "#########", "##.###.##", "##.###.##", "####.####", ".#######.", "..#.#.#..", "..#####..", "........."],
    eye:    [".........", "...###...", ".##...##.", "#..###..#", "#.#####.#", "#..###..#", ".##...##.", "...###...", "........."],
    knife:  ["........#", ".......##", "......##.", ".....##..", "....##...", ".#.##....", ".###.....", "##.#.....", "#........"],
    moon:   ["...####..", "..###....", ".###.....", ".###.....", ".###.....", ".###.....", "..###....", "...####..", "........."],
    flame:  ["....#....", "...##....", "...###...", "..####.#.", ".#######.", ".#######.", ".#######.", "..#####..", "...###..."],
    hand:   [".#.#.#...", ".#.#.#.#.", ".#.#.#.#.", ".#######.", ".#######.", ".#######.", "..######.", "...####..", "...####.."],
    mask:   [".#######.", "#########", "##.###.##", "##.###.##", "#########", "#########", ".###.###.", "..#...#..", "...###..."],
```
