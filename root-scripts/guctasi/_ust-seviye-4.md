# guctasi.js — üst seviye kod

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
// ================================================================= SAYFALAR
var CARDS = [
    {id: "pn", ic: "fist", col: 0xab47bc, n: "YUMRUK", cost: "pn", kind: "cast", tip: "Bakt\u0131\u011f\u0131n varl\u0131\u011fa dev yumruk: a\u011f\u0131r hasar ve savrulma",
     d: ["A\u011f\u0131r hasar ve", "dev savrulma.", "\u00d6n\u00fcndekileri iter."]},
    {id: "bm", ic: "beam", col: 0xce93d8, n: "I\u015eIN", cost: "bm", kind: "beam", tip: "Bakt\u0131\u011f\u0131n yeri izleyen mor g\u00fc\u00e7 \u0131\u015f\u0131n\u0131",
     d: ["Mor g\u00fc\u00e7 \u0131\u015f\u0131n\u0131.", "Hattaki herkes", "hasar al\u0131r, itilir."]},
    {id: "sl", ic: "slam", col: 0x8e6bd8, n: "YER PAR\u00c7ALA", cost: "sl", kind: "cast", tip: "Yere vur: \u015fok dalgas\u0131, \u00e7atlaklar, herkes havaya f\u0131rlar",
     d: ["\u015eok dalgas\u0131 ve", "\u00e7atlaklar. \u00c7evre", "havaya f\u0131rlar."]},
    {id: "ov", ic: "bolt", col: 0xffb300, n: "A\u015eIRI Y\u00dcK.", cost: "ov", kind: "toggle", tip: "G\u00fc\u00e7, diren\u00e7, h\u0131z ve mor aura",
     d: ["G\u00fc\u00e7, diren\u00e7, h\u0131z", "ve mor aura.", "Beden dolar."]},
    {id: "nv", ic: "nova", col: 0xe040fb, n: "NOVA", cost: "nv", kind: "cast", tip: "\u015earj et, sonra devasa k\u00fcre \u015feklinde patlat",
     d: ["\u00c7evreden g\u00fc\u00e7 \u00e7eker,", "devasa k\u00fcre olarak", "patlar."]}
];
var GUIDE = {
    powers: [
        ["G\u00dc\u00c7 YUMRU\u011eU", "Bakt\u0131\u011f\u0131n varl\u0131\u011fa dev bir yumruk atar: a\u011f\u0131r hasar ve b\u00fcy\u00fck savrulma. Kimse yoksa \u00f6n\u00fcndeki herkesi \u015fok dalgas\u0131yla iter."],
```
