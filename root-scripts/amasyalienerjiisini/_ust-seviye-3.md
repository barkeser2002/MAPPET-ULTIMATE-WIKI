# amasyalienerjiisini.js — üst seviye kod

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
    kalkanYaricap: 2.5,
    kalkanVurusBedeli: 12,   // al\u0131nan her vuru\u015fta kalkandan d\u00fc\u015fen
    kalkanMermiBedeli: 5,    // yok edilen her mermide kalkandan d\u00fc\u015fen
    kalkanBeklemeSn: 8,      // kalkan k\u0131r\u0131l\u0131nca bekleme
    dongu: 2                 // ana d\u00f6ng\u00fc aral\u0131\u011f\u0131 (tick)
};
var RENKLER = [
    { ad: "Mavi", c: [0.15, 0.9, 1.0], rgb: 0x26e6ff },
    { ad: "K\u0131z\u0131l", c: [1.0, 0.15, 0.25], rgb: 0xff2640 },
    { ad: "Ye\u015fil", c: [0.2, 1.0, 0.4], rgb: 0x33ff66 },
    { ad: "Mor", c: [0.7, 0.3, 1.0], rgb: 0xb44dff },
    { ad: "Alt\u0131n", c: [1.0, 0.8, 0.2], rgb: 0xffcc33 },
    { ad: "Beyaz", c: [1.0, 1.0, 1.0], rgb: 0xffffff }
];
var GUC_ADI = ["", "D\u00fc\u015f\u00fck", "Orta", "Y\u00fcksek", "Y\u0131k\u0131c\u0131"];
var PROJ = /arrow|fireball|snowball|egg|trident|bullet|skull|spit|potion|thrown|firework|projectile|laser|rocket/;
var SS = "\u00a7";
var PT = {};
// ---------------------------------------------------------------------
//  ARAY\u00dcZ (GUI)
// ---------------------------------------------------------------------
var W = 460, H = 322;
var TH = {
    bg: 0x050a12, panel: 0x0a1320, card: 0x0f1d30, card2: 0x15304e, border: 0x1f4a73,
    cyan: 0x26e6ff, blue: 0x2b8cff, green: 0x4dffa6, red: 0xff4d6d, gold: 0xffd24a, orange: 0xffa94d, violet: 0xb44dff,
    text: 0xe6f6ff, dim: 0x7fa4c4, faint: 0x4a6a88
};
var BTN = {
    primary: { top: 0x3fe8ff, bot: 0x0a88b8, fg: 0x021018 },
    danger: { top: 0xff5a78, bot: 0xa3152f, fg: 0xffffff },
    success: { top: 0x4dffa6, bot: 0x14946a, fg: 0x021a10 },
    secondary: { top: 0x24557f, bot: 0x173a58, fg: 0xe6f6ff },
```
