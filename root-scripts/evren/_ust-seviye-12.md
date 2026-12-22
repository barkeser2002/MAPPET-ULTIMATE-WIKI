# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 12/17 · [önceki](_ust-seviye-11.md) · [sonraki](_ust-seviye-13.md)

```javascript
    S.pager(nav.page, pages, LX, y + 16 + per * 40 + 2, 500);
};
ROUTES.dp = function (c, p, parts, ctx, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name), r;
    if (!f || !isLeader(f, name)) return true;
    var act = parts[1];
    if (act === "ans") r = answerProposal(c, Number(parts[2]), parts[3] === "y");
    else
    {
        var target = Number(parts[2]);
        if (act === "war") r = setWar(c, f.id, target, name);
        else if (act === "ally") r = propose(c, "ally", f.id, target);
        else if (act === "peace") r = propose(c, "peace", f.id, target);
        else if (act === "break") r = breakAlliance(c, f.id, target);
        else return true;
    }
    toast(nav, r.msg, r.ok ? TH.green : TH.red);
    return true;
};
SCREENS.war = function (S, c, p, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name), admin = isAdmin(name);
    var wars = dget(c, "ev.war", []).slice().reverse(), i;
    wars.sort(function (a, b)
    {
        var pa = a.st === "bekliyor" ? 0 : 1, pb = b.st === "bekliyor" ? 0 : 1;
        return pa !== pb ? pa - pb : b.ts - a.ts;
    });
    S.text(SS + "lSava\u015f Kay\u0131tlar\u0131", LX, CY + 2, TH.text);
    S.text("Sald\u0131r\u0131dan sonra " + CFG.RP_WINDOW_MIN + " dk RP sava\u015f\u0131 s\u00fcresi var; sonra liderler otomatik \u00e7\u00f6zebilir.", LX + 110, CY + 3, TH.faint);
    var per = 5;
    var pages = Math.max(1, Math.ceil(wars.length / per));
    nav.page = clamp(nav.page, 0, pages - 1);
    if (wars.length === 0)
    {
        S.empty("Hen\u00fcz sava\u015f yok. Bar\u0131\u015f d\u00f6nemi \u2726", 140);
        return;
    }
    var start = nav.page * per;
    for (i = 0; i < per && start + i < wars.length; i++)
```
