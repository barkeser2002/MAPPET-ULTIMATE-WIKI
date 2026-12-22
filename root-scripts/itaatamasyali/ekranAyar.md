# itaatamasyali.js — ekranAyar() (satır 1110)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 256, TH.gold);

    S.text(SS + "lE\u011filme derinli\u011fi  " + SS + "7(kafa a\u00e7\u0131s\u0131)", 24, 72, TH.text);
    S.chips("set:pitch", [60, 70, 80, 90].map(function (v) { return { v: v, label: v + "\u00b0" }; }), 24, 86, 432, 4, ayar.pitch);

    S.text(SS + "lE\u011filme h\u0131z\u0131", 24, 112, TH.text);
    S.chips("set:hiz", [{ v: 8, label: "H\u0131zl\u0131" }, { v: 14, label: "Normal" }, { v: 28, label: "Yava\u015f" }, { v: 44, label: "\u00c7ok yava\u015f" }], 24, 126, 432, 4, ayar.egilme);

    S.text(SS + "lG\u00f6vde pozu  " + SS + "7(Blockbuster pose ad\u0131)", 24, 152, TH.text);
    S.chips("set:poz", [{ v: 0, label: "sneaking" }, { v: 1, label: "kneeling" }, { v: 2, label: "crouching" }], 24, 166, 432, 4, ayar.pozIdx);

    S.text(SS + "lOtomatik kalkma", 24, 192, TH.text);
    S.chips("set:oto", [{ v: 0, label: "Ben kald\u0131r\u0131nca" }, { v: 30, label: "30 sn" }, { v: 60, label: "1 dk" }, { v: 300, label: "5 dk" }], 24, 206, 432, 4, ayar.oto);

    S.toggle("tg:govde", "G\u00f6vde de e\u011filsin", 24, 236, 210, ayar.govde, "Kafayla birlikte g\u00f6vde pozu uygulan\u0131r");
    S.toggle("tg:kilit", "Yerinden k\u0131p\u0131rdayamas\u0131n", 246, 236, 210, ayar.kilit, "Y\u00fcr\u00fcme ve z\u0131plama kilidi");
    S.toggle("tg:efekt", "Alt\u0131n halka efekti", 24, 262, 210, ayar.efekt, "G\u00f6rsel par\u00e7ac\u0131k ve sesler");
    S.toggle("tg:bildir", "Hedefe ba\u015fl\u0131k g\u00f6ster", 246, 262, 210, ayar.bildir, "Varsay\u0131lan: kapal\u0131 (hi\u00e7bir yaz\u0131 yok)");
    S.text("Menzil: " + ayar.menzil + " blok", 24, 292, TH.faint, 0);
    S.chips("set:menzil", [{ v: 15, label: "15" }, { v: 30, label: "30" }, { v: 50, label: "50" }], 346, 288, 110, 3, ayar.menzil);
}
```
