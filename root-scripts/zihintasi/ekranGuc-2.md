# zihintasi.js — ekranGuc() (satır 1359)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](ekranGuc.md) · [sonraki](ekranGuc-3.md)

```javascript
    for (i = 0; i < GUCLER.length; i++)
    {
        var g = GUCLER[i];
        var gx = 200 + (i % 4) * 67, gy = 82 + Math.floor(i / 4) * 52;
        var secili = ayar.sel === i;
        var bek = num(st, "zt_cd_" + g.id, 0) - now;
        var hazir = bek <= 0;

        S.rect(gx - 1, gy - 1, 65, 50, secili ? g.renk : TH.border);
        S.grad(gx, gy, 63, 48, secili ? mixc(g.renk, 0x000000, 0.6) : TH.card2, secili ? mixc(g.renk, 0x000000, 0.82) : TH.card);
        S.text(g.ikon, gx + 31, gy + 5, hazir ? g.renk : TH.faint, 0.5);
        S.text(g.kisa, gx + 31, gy + 20, secili ? 0xffffff : TH.text, 0.5);
        S.text(g.maliyet + "\u26a1", gx + 31, gy + 33, hazir ? TH.dim : TH.orange, 0.5);

        if (g.id === "kalkan" && kalkanVar(st)) S.rect(gx, gy + 46, 63, 2, TH.cyan);
        else if (!hazir) S.bar(gx + 2, gy + 44, 59, 3, 1 - bek / g.bekle, TH.orange);

        S.click("sel:" + i, gx, gy, 63, 48, g.ad + ": " + g.tip);
    }

    // 8. kutu: ayarlar k\u0131sayolu
    S.rect(200 + 3 * 67 - 1, 82 + 52 - 1, 65, 50, TH.border);
    S.grad(200 + 3 * 67, 82 + 52, 63, 48, TH.card2, TH.card);
    S.text("\u2699", 200 + 3 * 67 + 31, 82 + 52 + 12, TH.dim, 0.5);
    S.text("Ayarlar", 200 + 3 * 67 + 31, 82 + 52 + 28, TH.dim, 0.5);
    S.click("tab:set", 200 + 3 * 67, 82 + 52, 63, 48, "Ayarlar");

    // ---- bilgi penceresi: hedef okuma ya da zihin sesi formu
    var sel = GUCLER[ayar.sel];

    S.card(192, 194, 278, 78, sel.renk);
```
