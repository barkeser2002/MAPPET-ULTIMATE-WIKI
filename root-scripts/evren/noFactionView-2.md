# evren.js — noFactionView() (satır 1774)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](noFactionView.md) · [sonraki](noFactionView-3.md)

```javascript
    S.text("\u00d6nizleme:", LX + 12, CY + 174, TH.dim);
    S.text(EMBLEMS[emI] + " " + (pn.length ? pn : "Birlik Ad\u0131"), LX + 62, CY + 174, pc);

    S.button("fc:create", "\u2726 Birli\u011fi Kur", LX + 12, CY + 192, LW - 24, 22, "primary", "Ba\u015flang\u0131\u00e7 hazinesi: " + CFG.START_GP + " GP");

    // --- sağ: mevcut birlikler
    facs.sort(function (a, b) { return powerOf(b, map) - powerOf(a, map); });

    S.text(SS + "lBirlikler (" + facs.length + ")", RX, CY + 2, TH.text);

    var per = 4;
    var pages = Math.max(1, Math.ceil(facs.length / per));

    nav.page = clamp(nav.page, 0, pages - 1);

    if (facs.length === 0)
    {
        S.empty("Hen\u00fcz birlik yok. \u0130lk birli\u011fi sen kur!", 120, RX + RW / 2);
        return;
    }

    var start = nav.page * per;

    for (i = 0; i < per && start + i < facs.length; i++)
    {
        var f = facs[start + i], y = CY + 16 + i * 48;
        var pending = false;

        for (k = 0; k < f.rq.length; k++) if (lc(f.rq[k]) === lc(p.getName())) pending = true;

        S.card(RX, y, RW, 44, f.col);
        S.text(f.em + " " + SS + "l" + trunc(f.n, 16), RX + 10, y + 6, f.col);
        S.text("Lider: " + trunc(f.ld, 14) + "  \u2022  " + f.mb.length + " \u00fcye", RX + 10, y + 19, TH.dim);
        S.text("B\u00f6lge " + provCount(f, map) + "  \u2022  Asker " + troopsOf(f, map) + "  \u2022  G\u00fc\u00e7 " + powerOf(f, map), RX + 10, y + 31, TH.faint);

        S.button(pending ? "" : "fc:join:" + f.id, pending ? "Bekliyor" : "Ba\u015fvur", RX + RW - 64, y + 12, 56, 18,
            pending ? "ghost" : "secondary", "Liderine kat\u0131lma iste\u011fi g\u00f6nder", pending || f.mb.length >= CFG.MAX_MEMBERS);
    }
```
