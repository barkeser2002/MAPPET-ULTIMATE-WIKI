# spawn.js — ekranAyar() (satır 1457)

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranAyar-2.md)

```javascript
function ekranAyar(S, st, ayar)
{
    S.card(10, 64, 460, 252, TH.green);

    S.text(SS + "lG\u00fc\u00e7 seviyesi  " + SS + "7(hasar)", 24, 72, TH.text);
    S.chips("set:dmg", [1, 2, 3].map(function (v) { return { v: v, label: ["", "Hafif", "Orta", "A\u011f\u0131r"][v] + " (" + AYAR.hasarPatlama[v] + ")" }; }), 24, 86, 432, 4, ayar.dmg);

    S.text(SS + "lPatlama boyutu", 24, 112, TH.text);
    S.chips("set:boy", [1, 2, 3].map(function (v) { return { v: v, label: ["", "K\u00fc\u00e7\u00fck", "Orta", "B\u00fcy\u00fck"][v] + " (" + AYAR.patlamaYaricap[v] + " blok)" }; }), 24, 126, 432, 4, ayar.boy);

    S.text(SS + "lMenzil", 24, 152, TH.text);
    S.chips("set:rng", [14, 20, 28].map(function (v) { return { v: v, label: v + " blok" }; }), 24, 166, 210, 4, ayar.rng);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 246, 152, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 246, 166, 210, 4, ayar.fx);

    S.text(SS + "lHellfire s\u00fcresi", 24, 192, TH.text);
    S.chips("set:asure", [3, 4, 6].map(function (v) { return { v: v, label: v + " sn" }; }), 24, 206, 210, 4, ayar.asure);

    S.text(SS + "l\u00d6l\u00fcmc\u00fcl \u0131\u015f\u0131n s\u00fcresi", 246, 192, TH.text);
    S.chips("set:isure", [1.5, 2, 3].map(function (v) { return { v: v, label: v + " sn" }; }), 246, 206, 210, 4, ayar.isure);
```
