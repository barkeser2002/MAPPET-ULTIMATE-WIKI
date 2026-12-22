# kaosparcalama.js — handler() (satır 1642)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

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
        else if (parts[0] === "set") st.setNumber("zk_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "zk_s_" + parts[1];

            st.setNumber(key, num(st, key, parts[1] === "gizle" ? 0 : 1) === 1 ? 0 : 1);
        }
        else if (parts[0] === "go")
        {
            if (parts[1] === "use")
            {
                var ok = baslat(c, p);

                if (ok) kapat = true;
                else toast(nav, "Ba\u015flat\u0131lamad\u0131 (eylem \u00e7ubu\u011funa bak).", TH.orange);
            }
            else if (parts[1] === "rel")
            {
                var n = toparlaHepsi(p, simdi());

                toast(nav, n > 0 ? "Par\u00e7alar toparlan\u0131yor..." : "B\u0131rak\u0131lacak kimse yok.");
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}
```
