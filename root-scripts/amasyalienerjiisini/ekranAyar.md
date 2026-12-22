# amasyalienerjiisini.js — ekranAyar() (satır 1389)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranAyar(S, st, ayar)
{
    S.card(12, 64, 436, 244, TH.cyan);

    S.text(SS + "lI\u015f\u0131n rengi", 26, 72, TH.text);

    var cs = [];

    for (var i = 0; i < RENKLER.length; i++) cs.push({ v: i, label: RENKLER[i].ad, rgb: RENKLER[i].rgb });

    S.chips("set:col", cs, 26, 86, 408, 4, ayar.col);

    S.text(SS + "lI\u015f\u0131n g\u00fcc\u00fc  " + SS + "7(hasar)", 26, 114, TH.text);
    S.chips("set:pow", [1, 2, 3, 4].map(function (v) { return { v: v, label: GUC_ADI[v] + " (" + AYAR.hasarlar[v] + ")" }; }), 26, 128, 408, 4, ayar.pow);

    S.text(SS + "lMenzil  " + SS + "7(k\u0131sa mesafe)", 26, 156, TH.text);
    S.chips("set:rng", AYAR.menzilSecenek.map(function (v) { return { v: v, label: v + " blok" }; }), 26, 170, 408, 4, ayar.rng);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 26, 198, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 26, 212, 408, 4, ayar.fx);

    S.toggle("tg:pierce", "Delici \u0131\u015f\u0131n", 26, 242, 198, ayar.pierce, "I\u015f\u0131n hatt\u0131ndaki herkese yar\u0131m hasar");
    S.toggle("tg:keep", "Hedefleri koru", 234, 242, 200, ayar.keep, "Ate\u015f ettikten sonra i\u015faretler silinmez");
    S.toggle("tg:push", "Kalkan iter", 26, 268, 198, ayar.push, "Yakla\u015fanlar\u0131 kalkan geri iter");
    S.toggle("tg:track", "Hedef takibi", 234, 268, 200, ayar.track, "\u0130\u015faretli varl\u0131klar\u0131 hareket ettik\u00e7e izle");
}
```
