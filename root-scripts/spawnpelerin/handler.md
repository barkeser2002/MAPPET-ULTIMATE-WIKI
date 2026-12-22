# spawnpelerin.js — handler() (satır 1774)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c)
{
    try
    {
        var p = c.getSubject();

        if (!p) return;

        var ctx = p.getUIContext();

        if (!ctx || ctx.isClosed()) return;

        var id = String(ctx.getLast());

        if (id === "" || id === "null" || id === "undefined") return;

        var st = p.getStates();
        var nav = getNav(p);
        var parts = id.split(":");
        var kapat = false;

        if (parts[0] === "tab") nav.tab = parts[1];
        else if (parts[0] === "set") st.setNumber("lt_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "lt_s_" + parts[1];

            st.setNumber(key, num(st, key, parts[1] === "lethal" ? 0 : 1) === 1 ? 0 : 1);
        }
        else if (parts[0] === "form")
        {
            if (!kullanabilirMi(p)) toast(nav, "Yetkin yok.", TH.red);
            else formSec(c, p, Number(parts[1]));
        }
        else if (parts[0] === "do")
        {
            if (parts[1] === "kostum")
            {
                if (!kullanabilirMi(p)) toast(nav, "Yetkin yok.", TH.red);
                else if (kostumAcik(st)) kostumDagit(c, p);
                else if (!kostumCagir(c, p)) toast(nav, "Kost\u00fcm \u00e7a\u011fr\u0131lamad\u0131.", TH.orange);
            }
            else if (parts[1] === "kullan")
            {
                if (gucKullan(c, p)) kapat = true;
                else toast(nav, "G\u00fc\u00e7 kullan\u0131lamad\u0131 (eylem \u00e7ubu\u011funa bak).", TH.orange);
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}
```
