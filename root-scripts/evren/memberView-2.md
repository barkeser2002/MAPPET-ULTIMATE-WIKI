# evren.js — memberView() (satır 1861)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](memberView.md) · [sonraki](memberView-3.md)

```javascript
    if (nav.d.cf === "disband")
    {
        S.text(SS + "cEmin misin? Birlik ve b\u00f6lgeleri silinir!", LX + 14, CY + 184, TH.red);
        S.button("fc:disbandYes", "Evet, Da\u011f\u0131t", LX + 12, CY + 196, 112, 20, "danger");
        S.button("fc:disbandNo", "Vazge\u00e7", LX + 128, CY + 196, 104, 20, "ghost");
    }
    else if (leader)
    {
        S.button("fc:disband", "Birli\u011fi Da\u011f\u0131t", LX + 12, CY + 196, LW - 24, 20, "danger");
    }
    else
    {
        S.button("fc:leave", "Birlikten Ayr\u0131l", LX + 12, CY + 196, LW - 24, 20, "danger");
    }

    // --- sağ: üyeler
    S.text(SS + "l\u00dcyeler (" + f.mb.length + ")", RX, CY + 2, TH.text);

    var per = 5;
    var pages = Math.max(1, Math.ceil(f.mb.length / per));

    nav.page = clamp(nav.page, 0, pages - 1);

    var start = nav.page * per;

    for (i = 0; i < per && start + i < f.mb.length; i++)
    {
        var m = f.mb[start + i], y = CY + 16 + i * 24;
        var isL = lc(m) === lc(f.ld);
        var online = findOnline(c, m) !== null;

        S.card(RX, y, RW, 22, isL ? TH.gold : undefined);
        S.text((online ? SS + "a\u25cf " : SS + "8\u25cf ") + SS + "f" + trunc(m, 16), RX + 10, y + 7, TH.text);

        if (isL) S.text("\u2605 Lider", RX + RW - 10, y + 7, TH.gold, 1);
        else if (leader) S.button("fc:kick:" + m, "At", RX + RW - 38, y + 3, 32, 16, "danger", m + " adl\u0131 \u00fcyeyi at");
    }

    var shown = Math.min(per, f.mb.length - start);

    S.pager(nav.page, pages, RX, CY + 16 + shown * 24 + 2, RW);

    // başvurular (lider)
    if (leader)
    {
        var ry = CY + 16 + shown * 24 + (pages > 1 ? 26 : 8);
```
