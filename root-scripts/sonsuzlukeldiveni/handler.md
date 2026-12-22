# sonsuzlukeldiveni.js — handler() (satır 1649)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handler-2.md)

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

        var st = ST(c);
        var nav = getNav(p);
        var parts = id.split(":");
        var kapat = false;
        var i;

        if (parts[0] === "tab") { nav.tab = parts[1]; nav.conf = 0; }
        else if (parts[0] === "st")
        {
            if (parts[1] === "all")
            {
                if (takiliSay(p) === 6) for (i = 0; i < 6; i++) tasCikar(p, i);
                else
                {
                    var eksik = "";

                    for (i = 0; i < 6; i++) if (!takili(p, i) && !tasTak(p, i)) eksik = TASLAR[i].ad;

                    if (eksik !== "") toast(nav, eksik + " e\u015fyas\u0131 yok.", TH.red);
                }
            }
            else
            {
                var idx = Number(parts[1]);

                if (takili(p, idx)) tasCikar(p, idx);
                else if (!tasTak(p, idx)) toast(nav, TASLAR[idx].ad + " e\u015fyas\u0131 envanterinde yok.", TH.red);
            }
        }
        else if (parts[0] === "sn")
        {
            if (parts[1] === "ask") nav.conf = 1;
            else if (parts[1] === "no") nav.conf = 0;
            else if (parts[1] === "yes")
            {
                nav.conf = 0;
                saveNav(p, nav);
                p.closeUI();
                snapBaslat(c, p);
```
