# spawn.js — ekranGuc() (satır 1384)

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ekranGuc.md) · [sonraki](ekranGuc-3.md)

```javascript
    // ---- sa\u011f \u00fcst: enerji
    S.card(210, 64, 260, 40, TH.green);
    S.text("NEKROPLAZMA", 222, 70, TH.dim, 0);
    S.text(Math.floor(enerji) + " / " + AYAR.enerjiMax, 458, 70, frac > 0.25 ? TH.green : TH.orange, 1);
    S.bar(222, 84, 236, 11, frac, frac > 0.25 ? 0x7dff9e : 0xff9a5c, frac > 0.25 ? 0x0f8a3a : 0xb3321a);

    for (i = 1; i < 10; i++) S.rect(222 + Math.round(i * 23.6), 85, 1, 9, 0x000000, 0x90);

    // ---- g\u00fc\u00e7 kartlar\u0131
    for (i = 0; i < GUCLER.length; i++)
    {
        var g = GUCLER[i];
        var y = 110 + i * 68;
        var bek = num(st, "hs_cd_" + g.id, 0) - now;
        var mal = maliyetOf(g.id, ayar);
        var hazir = bek <= 0;
        var yeter = enerji >= mal;

        S.card(210, y, 260, 64, g.renk);
        S.circle(238, y + 28, 18, 0x000000, 0xff);

        if (g.id === "patlama") S.ikonOrb(238, y + 28, 9 + ayar.boy * 2, g.renk);
        else if (g.id === "ates") S.ikonAlev(238, y + 28, 30);
        else S.ikonIsin(238, y + 28, g.renk);

        S.text(SS + "l" + g.ad, 266, y + 7, TH.text, 0);
        S.pill(462, y + 6, g.tus, g.renk, 1);
        S.text(g.tip, 266, y + 21, TH.dim, 0);
        S.text(mal + " nekro  \u2022  " + (AYAR.bekle[g.id] / 1000) + " sn", 266, y + 34, yeter ? TH.faint : TH.orange, 0);

        if (!hazir) S.bar(266, y + 55, 140, 4, 1 - bek / AYAR.bekle[g.id], TH.orange);
        else S.rect(266, y + 56, 140, 2, g.renk, 0x40);

        S.button("do:" + g.id, "Kullan", 412, y + 36, 52, 22, g.id === "ates" ? "hell" : "primary", "Bakt\u0131\u011f\u0131n hedefe uygula", !hazir || !yeter);
    }
```
