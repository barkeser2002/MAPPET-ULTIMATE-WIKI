# soldierboy.js — ekranReaktor() (satır 1688)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ekranReaktor-2.md)

```javascript
function ekranReaktor(S, c, p, st, ayar, kuy, sd, now)
{
    var i;
    var rad = radOku(st);
    var frac = rad / 100;
    var kritik = frac >= 0.999;
    var izin = kullanabilirMi(p);
    var bek = num(st, "sb_cd", 0) - now;
    var R = Math.round(AYAR.yaricap[ayar.guc] * (0.45 + 0.55 * frac));

    // ---- sol: reaktor
    S.card(10, 64, 204, 256, kritik ? TH.red : TH.yellow);

    for (i = 0; i < 28; i++) S.rect(16 + ((i * 53 + 9) % 192), 68 + ((i * 29 + 5) % 246), 1, 1, 0xffffff, 0x18 + (i % 4) * 0x10);

    S.reaktor(112, 128, 56, frac, 0);

    S.text("RADYASYON DEPOSU", 112, 70, TH.dim, 0.5);
    S.text(SS + "l" + Math.floor(rad) + "%", 112, 194, kritik ? TH.red : TH.yellow, 0.5);
    S.text(kritik ? "KR\u0130T\u0130K K\u00dcTLE" : (sd ? "\u015earj oluyor..." : "Depo"), 112, 206, kritik ? TH.red : TH.dim, 0.5);

    S.geiger(112, 244, 42, frac);
    S.text("\u00b5Sv", 112, 249, TH.faint, 0.5);

    S.button("do:sarj", sd ? "\u23f9 \u015earj\u0131 Durdur" : "\u2622 \u015earj Et", 20, 262, 184, 18, sd ? "ghost" : "primary", "Radyasyon biriktir (saniyede %" + AYAR.sarjHizi + ")", !izin || kuy.length > 0 || kritik);
    S.button("do:patlama", bek > 0 ? "So\u011fuyor " + Math.ceil(bek / 1000) + " sn" : "\u2622 PATLAT", 20, 284, 184, 30, "danger", "N\u00fckleer sal\u0131n\u0131m: yar\u0131\u00e7ap ~" + R + " blok", !izin || kuy.length > 0 || bek > 0 || rad < AYAR.minPatlama);

    // ---- sa\u011f \u00fcst: patlama \u00f6nizleme
    S.card(224, 64, 246, 100, TH.red);
    S.text(SS + "lN\u00dcKLEER SAL\u0130NIM", 236, 70, TH.text);
    S.pill(462, 69, GUC_ADI[ayar.guc].toUpperCase(), TH.yellow, 1);
```
