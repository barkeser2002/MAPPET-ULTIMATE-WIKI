# soldierboy.js — ekranReaktor() (satır 1688)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ekranReaktor-2.md)

```javascript
    // ---- sa\u011f alt: g\u00fc\u00e7 se\u00e7ici
    S.card(224, 254, 246, 66, TH.yellow);
    S.text(SS + "lPATLAMA G\u00dcC\u00dc", 236, 259, TH.text);
    S.chips("set:guc", [1, 2, 3].map(function (v) { return { v: v, label: GUC_ADI[v] + " (" + AYAR.yaricap[v] + ")", tip: "Azami yar\u0131\u00e7ap " + AYAR.yaricap[v] + " blok" }; }), 236, 272, 222, 3, ayar.guc);
    S.text("Toplam sal\u0131n\u0131m: " + SS + "e" + num(st, "sb_st_pat", 0) + SS + "7   Hasar: " + SS + "c" + Math.floor(num(st, "sb_st_hasar", 0)) + SS + "7   G\u00fc\u00e7 silinen: " + SS + "9" + dget(c, "cv.log", []).length, 347, 300, TH.dim, 0.5);
}
```
