# sonsuzlukeldiveni.js — ekranToz() (satır 1597)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranToz(S, c)
{
    var kayit = tozKayitlari(c);
    var list = [], k;

    for (k in kayit) if (kayit.hasOwnProperty(k)) list.push(kayit[k]);

    list.sort(function (a, b) { return b.ts - a.ts; });

    S.card(10, 64, 460, 250, TH.violet);
    S.text(SS + "lTOZ OLANLAR (" + list.length + ")", 24, 72, TH.text);
    S.button("gb:all", "\u21ba Hepsini Geri Getir", 330, 68, 130, 16, "success", "T\u00fcm toz olanlar\u0131 geri getir", list.length === 0);

    if (list.length === 0)
    {
        S.text("\u2726", 240, 160, TH.faint, 0.5);
        S.text("Kimse toza kar\u0131\u015fmad\u0131.", 240, 176, TH.faint, 0.5);

        return;
    }

    for (var i = 0; i < Math.min(9, list.length); i++)
    {
        var y = 92 + i * 24;
        var it = list[i];

        S.rect(20, y, 440, 21, TH.card);
        S.rect(20, y, 3, 21, 0x777777);
        S.text(trunc(it.n, 16), 32, y + 7, TH.text, 0);
        S.text(fmtTarih(it.ts) + " \u2022 " + trunc(it.by, 10), 200, y + 7, TH.dim, 0);
        S.button("gb:" + lc(it.n), "Geri Getir", 382, y + 3, 70, 15, "secondary", it.n + " geri getir");
    }

    if (list.length > 9) S.text("+" + (list.length - 9) + " ki\u015fi daha", 240, 308, TH.faint, 0.5);
}
```
