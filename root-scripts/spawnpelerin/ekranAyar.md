# spawnpelerin.js — ekranAyar() (satır 1707)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 252, TH.red);

    S.text(SS + "lG\u00fc\u00e7 seviyesi  " + SS + "7(zincir, diken, silah hasar\u0131)", 24, 74, TH.text);
    S.chips("set:dmg", [1, 2, 3].map(function (v) { return { v: v, label: ["", "Hafif", "Orta", "A\u011f\u0131r"][v] }; }), 24, 88, 432, 4, ayar.dmg);

    S.text(SS + "lZincir menzili", 24, 116, TH.text);
    S.chips("set:rng", [14, 20, 28].map(function (v) { return { v: v, label: v + " blok" }; }), 24, 130, 432, 4, ayar.rng);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 24, 158, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 24, 172, 432, 4, ayar.fx);

    S.toggle("tg:lethal", "\u00d6ld\u00fcr\u00fcc\u00fc hasar", 24, 204, 210, ayar.lethal, "Kapal\u0131yken hedefler 1 HP'de kal\u0131r");
    S.toggle("tg:notify", "Hedefe ekran mesaj\u0131", 246, 204, 210, ayar.notify, "Z\u0130NC\u0130RLEND\u0130N vb. ba\u015fl\u0131klar");
    S.toggle("tg:gozler", "Ye\u015fil Spawn g\u00f6zleri", 24, 230, 210, ayar.gozler, "Kost\u00fcm a\u00e7\u0131kken g\u00f6zlerin parlar");
    S.toggle("tg:pelerin", "Pelerin g\u00f6r\u00fcns\u00fcn", 246, 230, 210, ayar.pelerin, "Kanat d\u0131\u015f\u0131ndaki formlarda pelerin");
    S.toggle("tg:dus", "Kanat: d\u00fc\u015fme korumas\u0131", 24, 256, 432, ayar.dus, "Kanat \u00e7\u0131rpt\u0131ktan sonra 4 sn Diren\u00e7 IV (d\u00fc\u015fme hasar\u0131 yok)");
}
```
