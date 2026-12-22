# zihintasi.js — ekranAyar() (satır 1479)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 258, TH.gold);

    S.text(SS + "lKontrol modu", 24, 74, TH.text);
    S.chips("set:mod", [{ v: 0, label: "Kukla (sen y\u00fcr\u00fcr, o da y\u00fcr\u00fcr)" }, { v: 1, label: "Takip (arkandan gelir)" }], 24, 88, 432, 4, ayar.mod);

    S.text(SS + "lKontrol / yan\u0131lsama s\u00fcresi", 24, 116, TH.text);
    S.chips("set:sure", [10, 20, 40, 60].map(function (v) { return { v: v, label: v + " sn" }; }), 24, 130, 432, 4, ayar.sure);

    S.text(SS + "lPsi\u015fik \u0131\u015f\u0131n g\u00fcc\u00fc  " + SS + "7(hasar)", 24, 158, TH.text);
    S.chips("set:isin", [1, 2, 3].map(function (v) { return { v: v, label: ["", "Hafif", "Orta", "G\u00fc\u00e7l\u00fc"][v] + " (" + AYAR.isinHasar[v] + ")" }; }), 24, 172, 432, 4, ayar.isin);

    S.text(SS + "lMenzil", 24, 200, TH.text);
    S.chips("set:rng", [20, 30, 40].map(function (v) { return { v: v, label: v + " blok" }; }), 24, 214, 210, 4, ayar.rng);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 246, 200, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 246, 214, 210, 4, ayar.fx);

    S.toggle("tg:notify", "Hedefe ekran mesaj\u0131 g\u00f6ster", 24, 248, 432, ayar.notify, "Zihin etkisindeki oyuncu bilgilendirilsin");
    S.text("\u0130pucu: kukla modunda y\u00fcr\u00fcd\u00fck\u00e7e hedef de y\u00fcr\u00fcr ve senin bakt\u0131\u011f\u0131n yere bakar.", 24, 280, TH.faint, 0);
}
```
