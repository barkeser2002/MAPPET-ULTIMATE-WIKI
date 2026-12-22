# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 11/17 · [önceki](_ust-seviye-10.md) · [sonraki](_ust-seviye-12.md)

```javascript
    var per = incoming.length > 0 ? 3 : 5;
    var pages = Math.max(1, Math.ceil(others.length / per));
    nav.page = clamp(nav.page, 0, pages - 1);
    if (others.length === 0)
    {
        S.empty("Hen\u00fcz ba\u015fka birlik yok.", 150);
        return;
    }
    var start = nav.page * per;
    for (i = 0; i < per && start + i < others.length; i++)
    {
        var o = others[start + i], ry = y + 16 + i * 40, rel = getRel(c, f.id, o.id);
        var relCol = rel === "war" ? TH.red : (rel === "ally" ? TH.cyan : TH.dim);
        S.card(LX, ry, 500, 36, o.col);
        S.text(o.em + " " + SS + "l" + trunc(o.n, 18), LX + 12, ry + 6, o.col);
        S.text("Lider: " + trunc(o.ld, 14) + "  \u2022  " + o.mb.length + " \u00fcye  \u2022  " + provCount(o, map) + " b\u00f6lge  \u2022  g\u00fc\u00e7 " + powerOf(o, map), LX + 12, ry + 21, TH.faint);
        S.pill(LX + 500 - 8, ry + 5, rel === "war" ? "SAVA\u015eTA" : (rel === "ally" ? "M\u00dcTTEF\u0130K" : "TARAFSIZ"), relCol, 1);
        var bx = LX + 500 - 8;
        if (rel === "war")
        {
            S.button(leader ? "dp:peace:" + o.id : "", "Bar\u0131\u015f Teklif Et", bx - 100, ry + 18, 100, 16, "secondary", "", !leader);
        }
        else if (rel === "ally")
        {
            S.button(leader ? "dp:break:" + o.id : "", "\u0130ttifak\u0131 Boz", bx - 100, ry + 18, 100, 16, "ghost", "", !leader);
        }
        else
        {
            S.button(leader ? "dp:war:" + o.id : "", "Sava\u015f \u0130lan Et", bx - 100, ry + 18, 100, 16, "danger", "", !leader);
            S.button(leader ? "dp:ally:" + o.id : "", "\u0130ttifak Teklif", bx - 204, ry + 18, 100, 16, "secondary", "", !leader);
        }
    }
```
