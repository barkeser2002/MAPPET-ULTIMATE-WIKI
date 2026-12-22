# spawnpelerin.js — ekranKostum() (satır 1643)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ekranKostum.md) · [sonraki](ekranKostum-3.md)

```javascript
    // ---- form se\u00e7ici 2x2
    for (i = 0; i < FORM.length; i++)
    {
        var f = FORM[i];
        var fx = 210 + (i % 2) * 132, fy = 110 + Math.floor(i / 2) * 46;
        var sec = ayar.form === i;
        var bek = num(st, "lt_cd_" + i, 0) - now;

        S.rect(fx - 1, fy - 1, 130, 44, sec ? f.renk : TH.border);
        S.grad(fx, fy, 128, 42, sec ? mixc(f.renk, 0x000000, 0.62) : TH.card2, sec ? mixc(f.renk, 0x000000, 0.8) : TH.card);
        S.circle(fx + 18, fy + 21, 12, 0x000000, 0xff);
        S.circle(fx + 18, fy + 21, 12, f.renk, 0x25);
        S.text(f.ikon, fx + 18, fy + 16, f.renk, 0.5);
        S.text(SS + "l" + f.kisa, fx + 38, fy + 8, sec ? 0xffffff : TH.text, 0);
        S.text(AYAR.maliyet[i] + " nekro \u2022 " + (AYAR.bekle[i] / 1000) + " sn", fx + 38, fy + 22, TH.faint, 0);

        if (bek > 0) S.bar(fx + 4, fy + 36, 120, 3, 1 - bek / AYAR.bekle[i], TH.orange);
        else if (sec) S.rect(fx + 4, fy + 37, 120, 2, f.renk, 0x80);

        S.click("form:" + i, fx, fy, 128, 42, f.ad + ": " + f.tip);
    }

    // ---- se\u00e7ili g\u00fc\u00e7
    var sf = FORM[ayar.form];
    var sb = num(st, "lt_cd_" + ayar.form, 0) - now;
    var yeter = enerji >= AYAR.maliyet[ayar.form];
```
