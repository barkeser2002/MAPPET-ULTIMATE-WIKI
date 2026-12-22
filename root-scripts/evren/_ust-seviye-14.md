# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 14/17 · [önceki](_ust-seviye-13.md) · [sonraki](_ust-seviye-15.md)

```javascript
ROUTES.wr = function (c, p, parts, ctx, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name), admin = isAdmin(name);
    var wars = dget(c, "ev.war", []), b = null, i;
    for (i = 0; i < wars.length; i++) if (wars[i].id === Number(parts[2])) b = wars[i];
    if (!b || b.st !== "bekliyor") { toast(nav, "Sava\u015f bulunamad\u0131 ya da bitti.", TH.red); return true; }
    var act = parts[1], r;
    if (act === "auto")
    {
        var mine = f && (f.id === b.af || f.id === b.df) && isLeader(f, name);
        if (!admin && !(mine && windowLeftMin(b) === 0)) { toast(nav, "RP s\u00fcresi dolmad\u0131.", TH.orange); return true; }
        r = resolveBattle(c, b, null, name);
    }
    else if ((act === "a" || act === "d") && admin) r = resolveBattle(c, b, act, name);
    else return true;
    toast(nav, r.msg, r.ok ? TH.green : TH.red);
    return true;
};
// ---------------------------------------------------------------------
//  TARİH
// ---------------------------------------------------------------------
var HIST_COL = { "kur": 0x5ee6a8, "topla": 0x74b35a, "sava\u015f": 0xff6b6b, "sald\u0131r\u0131": 0xffa94d, "ittifak": 0x4dd0e1, "bar\u0131\u015f": 0x9b8cff, "da\u011f\u0131l": 0x8f9bb8, "\u00fcye": 0x8f9bb8, "y\u00f6netim": 0xf5c451 };
SCREENS.hist = function (S, c, p, nav)
{
    var list = dget(c, "ev.hist", []).slice().reverse();
    var per = 11;
    var pages = Math.max(1, Math.ceil(list.length / per));
    nav.page = clamp(nav.page, 0, pages - 1);
    S.text(SS + "lEvrenin Tarihi", LX, CY + 2, TH.text);
    S.text(list.length + " olay", LX + 500, CY + 3, TH.faint, 1);
    if (list.length === 0)
    {
```
