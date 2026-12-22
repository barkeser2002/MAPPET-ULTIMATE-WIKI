# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 15/17 · [önceki](_ust-seviye-14.md) · [sonraki](_ust-seviye-16.md)

```javascript
        S.empty("Hen\u00fcz yaz\u0131lm\u0131\u015f bir tarih yok. \u0130lk sayfay\u0131 sen yaz!", 140);
        return;
    }
    var start = nav.page * per;
    for (var i = 0; i < per && start + i < list.length; i++)
    {
        var e = list[start + i], y = CY + 16 + i * 19;
        var col = HIST_COL[e.k] || TH.dim;
        S.rect(LX, y, 500, 17, TH.card);
        S.rect(LX, y, 3, 17, col);
        S.text(fmtDate(e.ts), LX + 10, y + 5, TH.faint);
        S.pill(LX + 70, y + 3, e.k.toUpperCase(), col);
        S.text(trunc(e.t, 76), LX + 130, y + 5, TH.text);
    }
    S.pager(nav.page, pages, LX, CY + 16 + per * 19 + 2, 500);
};
// ---------------------------------------------------------------------
//  YÖNETİM
// ---------------------------------------------------------------------
SCREENS.admin = function (S, c, p, nav)
{
    var name = String(p.getName());
    if (!isAdmin(name))
    {
        S.empty("Bu b\u00f6l\u00fcme eri\u015fim yetkin yok.", 140);
        return;
    }
    var facs = facList(c), map = mapState(c), i;
    S.text(SS + "lY\u00f6netim Paneli", LX, CY + 2, TH.gold);
    var per = 5;
    var pages = Math.max(1, Math.ceil(facs.length / per));
    nav.page = clamp(nav.page, 0, pages - 1);
    if (facs.length === 0) S.text("Birlik yok.", LX, CY + 20, TH.faint);
    var start = nav.page * per;
    for (i = 0; i < per && start + i < facs.length; i++)
    {
        var f = facs[start + i], y = CY + 16 + i * 30;
        S.card(LX, y, 500, 26, f.col);
        S.text(f.em + " " + SS + "l" + trunc(f.n, 16), LX + 12, y + 5, f.col);
        S.text(Math.floor(f.gp) + " GP  \u2022  " + provCount(f, map) + " b\u00f6lge  \u2022  " + f.mb.length + " \u00fcye", LX + 12, y + 16, TH.dim);
```
