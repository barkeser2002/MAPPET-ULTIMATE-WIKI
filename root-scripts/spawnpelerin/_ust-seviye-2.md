# spawnpelerin.js — üst seviye kod

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
    kullanicilar: [],        // dolu ise sadece bu oyuncular (kucuk harf). Bos = esyaya sahip herkes
    korumali: [],            // etkilenmeyecek oyuncular (kucuk harf)
    enerjiMax: 100,
    yenilenme: 4,            // saniyede dolan nekroplazma
    kostumBakim: 1.0,        // kostum acikken saniyede gider
    dongu: 2,                // dongu araligi (tick)
    maliyet: [15, 25, 15, 18],      // form sirasi: zincir, diken, kanat, silah
    bekle: [2500, 5000, 1200, 2000],
    hasarZincir: [0, 5, 8, 14],
    hasarDiken: [0, 10, 16, 26],
    hasarSilah: [0, 6, 9, 14],
    dikenYaricap: 4.5,
    yaratici: false
};
var SS = "\u00a7";
var KARA = [0.03, 0.03, 0.04];
var KIRMIZI = [0.85, 0.07, 0.1];
var KOYU = [0.4, 0.02, 0.05];
var YESIL = [0.22, 1.0, 0.42];
var CELIK = [0.62, 0.62, 0.68];
var BEYAZ = [1.0, 1.0, 1.0];
var FORM = [
    { id: "zincir", ad: "Zincirler", kisa: "Zincir", ikon: "\u221e", renk: 0xb0b4c0, tus: "Sa\u011f t\u0131k", tip: "Zincir f\u0131rlat: canl\u0131y\u0131 \u00e7ek ve sar, y\u00fczeye tak\u0131l\u0131p s\u0131\u00e7ra" },
    { id: "diken", ad: "Dikenler", kisa: "Diken", ikon: "\u2735", renk: 0xe0202a, tus: "Sa\u011f t\u0131k", tip: "Her yana diken patlamas\u0131: hasar + savrulma" },
    { id: "kanat", ad: "Pelerin & Kanatlar", kisa: "Kanat", ikon: "\u2766", renk: 0xc4121a, tus: "Sa\u011f t\u0131k", tip: "Kanat \u00e7\u0131rp: havaya f\u0131rla, r\u00fczgar\u0131 yak\u0131ndakileri iter" },
    { id: "silah", ad: "Silah", kisa: "Silah", ikon: "\u25ce", renk: 0x39ff6e, tus: "Sa\u011f t\u0131k", tip: "Koldan 3 mermilik seri at\u0131\u015f" }
];
var PT = {};
// ---------------------------------------------------------------------
//  ARAYUZ
```
