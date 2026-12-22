# spawn.js — üst seviye kod

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
    kullanicilar: [],        // dolu ise sadece bu oyuncular (kucuk harf). Bos = esyaya sahip herkes
    korumali: [],            // etkilenmeyecek oyuncular (kucuk harf)
    enerjiMax: 100,
    yenilenme: 3,            // saniyede dolan nekroplazma
    auraBakim: 1.0,          // aura acikken saniyede gider
    dongu: 2,
    maliyet: { patlama: [0, 12, 20, 32], ates: 25, isin: 35 },   // patlama boyutuna gore
    bekle: { patlama: 1500, ates: 6000, isin: 8000 },
    hasarPatlama: [0, 10, 18, 30],
    boyCarpan: [0, 1.0, 1.3, 1.7],
    patlamaYaricap: [0, 3.0, 4.5, 6.0],
    hasarAtes: [0, 3, 5, 8],           // her yarim saniyede
    atesYaricap: 4.5,
    hasarIsin: [0, 3, 5, 8],           // her 4 tickte
    rezervBaslangic: 9999,   // lore modu: baslangic necroplasm rezervi
    yaratici: false
};
var SS = "\u00a7";
var YESIL = [0.22, 1.0, 0.42];
var KOYUYESIL = [0.04, 0.35, 0.14];
var BEYAZ = [1.0, 1.0, 1.0];
var KARA = [0.03, 0.03, 0.04];
var TURUNCU = [1.0, 0.45, 0.05];
var KIRMIZI = [0.9, 0.1, 0.05];
var SARI = [1.0, 0.85, 0.2];
var PT = {};
// ---------------------------------------------------------------------
//  ARAYUZ
// ---------------------------------------------------------------------
var W = 480, H = 332;
var TH = {
    bg: 0x030604, panel: 0x070e09, card: 0x0c1a10, card2: 0x14301c, border: 0x1f5a30,
    green: 0x39ff6e, lime: 0xa8ffc0, dgreen: 0x0f8a3a, orange: 0xff7a1a, red: 0xe0301a, yellow: 0xffd84a, white: 0xffffff, bone: 0xdad6c8,
    text: 0xe6f8ea, dim: 0x8fb89a, faint: 0x4e7058
};
var BTN = {
    primary: { top: 0x39ff6e, bot: 0x0f8a3a, fg: 0x021208 },
    hell: { top: 0xff8a2a, bot: 0xa8260a, fg: 0xffffff },
    secondary: { top: 0x1f4a2c, bot: 0x12301c, fg: 0xe6f8ea },
```
