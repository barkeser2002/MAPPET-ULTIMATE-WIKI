# itaatamasyali.js — ekranPanel() (satır 1032)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranPanel.md)

```javascript
    S.button("do:bak", hd ? (liste[lc(hd.getName())] !== undefined ? "\u21c8 BAKTI\u011eINI KALDIR" : "\u21ca BAKTI\u011eINI E\u011eD\u0130R") : "\u21ca BAKTI\u011eINI E\u011eD\u0130R", 18, 264, 220, 24, "primary", "Men\u00fc a\u00e7\u0131lmadan \u00f6nce bakt\u0131\u011f\u0131n oyuncuyu e\u011fdir / kald\u0131r", !hd);
    S.button("do:hepsi", "Hepsini Kald\u0131r", 18, 292, 220, 20, "secondary", "T\u00fcm e\u011fik oyuncular\u0131 serbest b\u0131rak", anahtar.length === 0);

    // ---- sag: egik listesi
    S.card(256, 64, 214, 256, TH.violet);
    S.text(SS + "lE\u011e\u0130K OYUNCULAR (" + anahtar.length + ")", 268, 70, TH.text);

    if (anahtar.length === 0)
    {
        S.text("\u2726", 363, 160, TH.faint, 0.5);
        S.text("\u015eu an kimse e\u011fik de\u011fil.", 363, 176, TH.faint, 0.5);
    }

    for (i = 0; i < Math.min(8, anahtar.length); i++)
    {
        var e = liste[anahtar[i]];
        var y = 86 + i * 28;
        var fazAd = e.faz === "egil" ? "E\u011e\u0130L\u0130YOR" : (e.faz === "kalk" ? "KALKIYOR" : "E\u011e\u0130K");
        var fr = e.faz === "tut" ? TH.gold : (e.faz === "egil" ? TH.orange : TH.green);

        S.rect(264, y, 198, 25, TH.card);
        S.rect(264, y, 3, 25, fr);
        S.text(trunc(e.n, 12), 272, y + 4, TH.text, 0);
        S.text(mmss(now - e.t00), 272, y + 15, TH.faint, 0);
        S.pill(334, y + 6, fazAd, fr);
        S.button("kal:" + lc(e.n), "\u2716", 440, y + 4, 20, 17, "ghost", e.n + " kald\u0131r", e.faz === "kalk");
    }

    if (anahtar.length > 8) S.text("+" + (anahtar.length - 8) + " ki\u015fi daha", 363, 312, TH.faint, 0.5);
}
```
