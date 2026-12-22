# spawnpelerin.js — ekranKostum() (satır 1643)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ekranKostum-2.md)

```javascript
    S.card(210, 206, 260, 70, sf.renk);
    S.text(SS + "l" + sf.ad, 224, 212, TH.text, 0);
    S.pill(462, 211, sf.tus, sf.renk, 1);
    S.text(sf.tip, 224, 226, TH.dim, 0);
    S.text("Maliyet " + AYAR.maliyet[ayar.form] + " nekroplazma", 224, 240, yeter ? TH.faint : TH.orange, 0);
    S.button("do:kullan", sb > 0 ? "\u015earj " + Math.ceil(sb / 1000) + " sn" : "\u26a1 KULLAN", 224, 252, 234, 18, "primary", "Bakt\u0131\u011f\u0131n hedefe uygula (men\u00fc a\u00e7\u0131k, kamera sabit)", sb > 0 || !yeter);

    S.text("E\u015fya: sa\u011f t\u0131k = kullan \u2022 sol t\u0131k = sonraki form", 340, 286, TH.faint, 0.5);
    S.text("Men\u00fc a\u00e7\u0131kken bakt\u0131\u011f\u0131n hedefe uygular", 340, 298, TH.faint, 0.5);
}
```
