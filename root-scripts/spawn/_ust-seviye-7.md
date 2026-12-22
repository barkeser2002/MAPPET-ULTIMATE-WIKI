# spawn.js — üst seviye kod

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](_ust-seviye-6.md)

```javascript
    this.grad(x, y, w, 18, on ? 0x1e8a44 : TH.card2, on ? 0x126030 : TH.card);
    this.text((on ? "\u2714 " : "\u25cb ") + label, x + w / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
    this.click(id, x, y, w, 18, tip);
};
var TABLAR = [{ id: "guc", label: "G\u00fc\u00e7ler" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];
var GUCLER = [
    { id: "patlama", ad: "Necroplasm Patlamas\u0131", tus: "Sol t\u0131k", renk: 0x39ff6e, tip: "Ye\u015fil enerji k\u00fcresi: alan hasar\u0131, savrulma, yang\u0131n" },
    { id: "ates", ad: "Cehennem Ate\u015fi", tus: "Sa\u011f t\u0131k", renk: 0xff7a1a, tip: "Hellfire s\u00fctunlar\u0131: yak\u0131r, yava\u015flat\u0131r, s\u00fcrekli hasar" },
    { id: "isin", ad: "\u00d6l\u00fcmc\u00fcl I\u015f\u0131n", tus: "Shift + Sa\u011f t\u0131k", renk: 0xa8ffc0, tip: "Kalan necroplasm \u0131\u015f\u0131n\u0131: yoldaki herkesi deler" }
];
```
