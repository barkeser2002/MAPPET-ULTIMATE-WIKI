# kaosparcalama.js — üst seviye kod

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var PEMBE = [1.0, 0.5, 0.62];
var BEYAZ = [1.0, 0.85, 0.9];
// v\u00fccut par\u00e7alar\u0131: merkez (yerel, ayak taban\u0131 ortas\u0131), boyut, ayr\u0131lma y\u00f6n\u00fc
var PARCA = [
    { n: "ba\u015f", c: [0, 1.75, 0], s: [0.5, 0.5, 0.5], d: [0.0, 1.0, 0.25] },
    { n: "g\u00f6vde", c: [0, 1.125, 0], s: [0.5, 0.75, 0.25], d: [0.0, 0.35, -0.9] },
    { n: "sol kol", c: [-0.375, 1.125, 0], s: [0.25, 0.75, 0.25], d: [-1.0, 0.45, 0.1] },
    { n: "sa\u011f kol", c: [0.375, 1.125, 0], s: [0.25, 0.75, 0.25], d: [1.0, 0.45, 0.1] },
    { n: "sol bacak", c: [-0.125, 0.375, 0], s: [0.25, 0.75, 0.25], d: [-0.7, -0.05, 0.8] },
    { n: "sa\u011f bacak", c: [0.125, 0.375, 0], s: [0.25, 0.75, 0.25], d: [0.7, -0.05, 0.8] }
];
// z\u0131rh k\u0131r\u0131lma s\u0131ras\u0131: [yuva, getter, setter, kopma oran\u0131, y\u00fcksek]
var ZIRH = [
    ["bot", "getBoots", "setBoots", 0.18, 0.2],
    ["pantolon", "getLeggings", "setLeggings", 0.38, 0.7],
    ["g\u00f6\u011f\u00fcsl\u00fck", "getChestplate", "setChestplate", 0.58, 1.3],
    ["kask", "getHelmet", "setHelmet", 0.78, 1.8]
];
var PT = {};
// 8 k\u00f6\u015fe, 12 kenar
var KENAR = [];
(function ()
{
    for (var a = 0; a < 8; a++)
    {
        for (var b = a + 1; b < 8; b++)
        {
            var x = a ^ b;
            if (x === 1 || x === 2 || x === 4) KENAR.push([a, b]);
        }
    }
})();
var FAZ_ADI = ["KAVRAMA", "KOPMA", "\u00c7ARPMA", "YERDE", "TOPARLANMA"];
// ---------------------------------------------------------------------
//  ARAY\u00dcZ
// ---------------------------------------------------------------------
var W = 480, H = 330;
var TH = {
```
