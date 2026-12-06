# codemanbilgisayar.js — üst seviye kod

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 5/12 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
    { id: "ayar", ad: "Ayarlar", ikon: "gear", r1: 0xff8d9bb0, r2: 0xff4a5568, glif: "cark" },
    { id: "bilgi", ad: "Sistem", ikon: "processor", r1: 0xffff9e5e, r2: 0xffd84315, glif: "ekran" }
];

// Haber kategorileri sabit degil: yoneticiler Haberler uygulamasindan
// (veya haberKategori komutuyla) ekler/siler. Renkler addan otomatik secilir.
var KATEGORI_RENK = [0xff38bdf8, 0xffef4444, 0xfffbbf24, 0xffa78bfa, 0xff22c55e, 0xfffb7185, 0xff2dd4bf, 0xfff97316, 0xff818cf8, 0xffa3e635];

var POSTA_KLASOR = [
    { id: "gelen", ad: "Gelen", ikon: "download" },
    { id: "yildiz", ad: "Yildizli", ikon: "favorite" },
    { id: "taslak", ad: "Taslaklar", ikon: "edit" },
    { id: "giden", ad: "Giden", ikon: "upload" },
    { id: "arsiv", ad: "Arsiv", ikon: "folder" },
    { id: "cop", ad: "Cop", ikon: "remove" },
    { id: "rehber", ad: "Rehber", ikon: "bubble" }
];

// 12x12 masaustu glifleri ('#' = ana renk, '+' = golge)
var GLIFLER = {
    zarf: ["............", "############", "##........##", "#+#......#+#", "#.+#....#+.#", "#..+#..#+..#",
           "#...+##+...#", "#....++....#", "#..........#", "############", "............", "............"],
    klasor: ["............", "#####.......", "#...#.......", "#...######..", "############", "#++++++++++#",
             "#..........#", "#..........#", "#..........#", "#..........#", "############", "............"],
    firca: ["..........##", ".........###", "........###.", ".......###..", "......###...", ".....###....",
            "....+#+.....", "...###......", "..####......", ".#####......", "####........", "##.........."],
    resim: ["############", "#..........#", "#.++.......#", "#.++.......#", "#......#...#", "#.....###..#",
```
