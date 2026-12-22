# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 16/17 · [önceki](_ust-seviye-15.md) · [sonraki](_ust-seviye-17.md)

```javascript
        S.button("ad:gp:" + f.id + ":100", "+100 GP", LX + 500 - 214, y + 5, 64, 16, "success");
        S.button("ad:gp:" + f.id + ":-100", "-100 GP", LX + 500 - 146, y + 5, 64, 16, "ghost");
        S.button("ad:disband:" + f.id, "Da\u011f\u0131t", LX + 500 - 78, y + 5, 70, 16, "danger");
    }
    S.pager(nav.page, pages, LX, CY + 16 + per * 30 + 2, 500);
    if (nav.d.rs === "ask")
    {
        S.text(SS + "cT\u00dcM harita ve birlik verisi silinecek. Emin misin?", LX, CY + 208, TH.red);
        S.button("ad:resetYes", "Evet, S\u0131f\u0131rla", LX + 300, CY + 202, 110, 20, "danger");
        S.button("ad:resetNo", "Vazge\u00e7", LX + 416, CY + 202, 84, 20, "ghost");
    }
    else
    {
        S.button("ad:reset", "Evreni S\u0131f\u0131rla", LX + 360, CY + 202, 140, 20, "danger", "T\u00fcm birlik, harita, sava\u015f ve tarih verisini siler");
    }
};
ROUTES.ad = function (c, p, parts, ctx, nav)
{
    var name = String(p.getName());
    if (!isAdmin(name)) return true;
    var act = parts[1];
    if (act === "gp")
    {
        var f = facGet(c, Number(parts[2]));
        if (f) { f.gp = Math.max(0, f.gp + Number(parts[3])); facPut(c, f); hist(c, "y\u00f6netim", f.n + " hazinesi " + (Number(parts[3]) > 0 ? "+" : "") + parts[3] + " GP (" + name + ")."); toast(nav, "Hazine g\u00fcncellendi."); }
    }
    else if (act === "disband")
    {
        var fd = facGet(c, Number(parts[2]));
        if (fd) { disbandFaction(c, fd, name); toast(nav, fd.n + " da\u011f\u0131t\u0131ld\u0131.", TH.orange); }
    }
    else if (act === "reset") nav.d.rs = "ask";
    else if (act === "resetNo") nav.d.rs = "";
    else if (act === "resetYes")
    {
        var list = facList(c), i;
```
