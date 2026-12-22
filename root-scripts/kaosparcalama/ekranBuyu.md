# kaosparcalama.js — ekranBuyu() (satır 1485)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ekranBuyu-2.md)

```javascript
function ekranBuyu(S, c, p, st, ayar, l, now)
{
    var i;
    var rec = l.length > 0 ? l[0] : null;
    var f = rec ? faz(rec, now) : { ph: -1, k: 0 };

    // ---- sol: sahne
    S.card(10, 64, 226, 252, TH.red);
    S.muhur(123, 150, 78, TH.dark, 0x80);
    S.muhur(123, 150, 60, TH.red, 0x50);

    figur(S, 123, 222, f.ph < 0 ? -1 : f.ph, f.k, rec ? rec.seed : 7);

    var aD = ["KAVRAMA", "KOPMA", "\u00c7ARPMA", "YERDE"];

    for (i = 0; i < 4; i++)
    {
        var xx = 18 + i * 54;
        var on = f.ph === i || (f.ph === 4 && i === 3);

        S.rect(xx, 240, 50, 14, on ? TH.red : TH.card, on ? 0x66 : 0xff);
        S.rect(xx, 240, 50, 1, on ? TH.red : TH.border);
        S.text(aD[i], xx + 25, 244, on ? 0xffffff : TH.faint, 0.5);
    }

    if (rec)
    {
        var tam = AYAR.kavramaSn + rec.dur + AYAR.carpmaSn;
        var gecen = (now - rec.t0) / 1000;

        S.text(SS + "l" + trunc(rec.n, 14) + SS + "r" + SS + "7  \u2022  " + (f.ph === 4 ? "TOPARLANMA" : FAZ_ADI[f.ph]), 123, 260, TH.text, 0.5);
        S.bar(18, 274, 210, 8, f.ph >= 3 ? 1 : clamp(gecen / tam, 0, 1), 0xff6a80, 0xc0143c);
        S.text("Z\u0131rh: " + ["K\u0131r", "D\u00fc\u015f\u00fcr", "Dokunma"][rec.zirh] + "  \u2022  Son: " + ["Yerde tut", "\u00d6ld\u00fcr", "Toparla"][rec.son], 123, 288, TH.dim, 0.5);
    }
    else
    {
        S.text("Kaos enerjisi haz\u0131r", 123, 262, TH.dim, 0.5);
        S.text("Toplam par\u00e7alama: " + SS + "c" + num(st, "zk_st_adet", 0), 123, 276, TH.faint, 0.5);
        S.text("Bir canl\u0131ya bakarak men\u00fcy\u00fc a\u00e7.", 123, 292, TH.faint, 0.5);
    }

    // ---- sa\u011f \u00fcst: hedef kart\u0131
    var hd = hedefAl(p, AYAR.menzil);
```
