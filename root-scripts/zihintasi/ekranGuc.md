# zihintasi.js — ekranGuc() (satır 1359)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](ekranGuc-2.md)

```javascript
function ekranGuc(S, c, p, st, ayar, holds, now)
{
    var i;
    var enerji = enerjiOku(st);
    var frac = enerji / AYAR.enerjiMax;

    // ---- sol: ta\u015f + enerji halkas\u0131
    S.card(10, 64, 172, 258, TH.gold);
    S.ring(96, 124, 62, frac, frac > 0.3 ? TH.gold : TH.orange, 0x3a2e10);
    S.gem(96, 124, 40, 0.4 + 0.6 * frac);

    S.text("ZİHİN ENERJİSİ".replace("\u0130", "\u0130"), 96, 196, TH.dim, 0.5);
    S.text(Math.floor(enerji) + " / " + AYAR.enerjiMax, 96, 208, frac > 0.3 ? TH.gold : TH.orange, 0.5);
    S.bar(22, 221, 148, 8, frac, 0xfff3a0, 0xc88a00);

    // tutulanlar
    S.text(SS + "lZ\u0130H\u0130NLER", 22, 236, TH.text);

    if (holds.length === 0) S.text("Kimse etkilenmiyor.", 22, 250, TH.faint, 0);

    var ad = { kukla: "Kukla", takip: "Takip", tasi: "Havada", yanil: "Yan\u0131lsama" };

    for (i = 0; i < Math.min(2, holds.length); i++)
    {
        var y = 248 + i * 16;
        var rem = Math.max(0, Math.ceil((holds[i].bit - now) / 1000));

        S.rect(20, y, 154, 14, TH.card);
        S.text(trunc(holds[i].n, 8), 24, y + 3, TH.text, 0);
        S.text(ad[holds[i].m] + " " + rem + "s", 148, y + 3, TH.gold, 1);
        S.button("go:rel:" + holds[i].u, "\u2716", 152, y, 20, 14, "ghost", holds[i].n + " serbest b\u0131rak");
    }

    S.button("go:relall", "Hepsini B\u0131rak", 20, 286, 154, 16, "ghost", "T\u00fcm etkilenenleri serbest b\u0131rak", holds.length === 0);
    S.text("Kullan\u0131m: " + num(st, "zt_st_kullan", 0), 96, 306, TH.faint, 0.5);

    // ---- g\u00fc\u00e7 \u0131zgaras\u0131 (4x2)
    S.card(192, 64, 278, 124, TH.gold);
    S.text(SS + "lG\u00dc\u00c7LER", 204, 69, TH.gold);
```
