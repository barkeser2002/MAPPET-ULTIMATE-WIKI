# simbiyotkubbe.js — handler() (satır 1175)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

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

        function hata(m) { nav.toast = { t: m, c: TH.red, ts: simdi() }; }

        if (parts[0] === "kb")
        {
            if (parts[1] === "toggle")
            {
                if (!yetkili(p)) hata("Yetkin yok.");
                else if (aktifMi(st))
                {
                    if (kubbeKapat(c, p)) nav.toast = { t: "Kubbe kapan\u0131yor...", c: TH.green, ts: simdi() };
                }
                else nav.conf = 1;
            }
            else if (parts[1] === "no") nav.conf = 0;
            else if (parts[1] === "yes")
            {
                nav.conf = 0;
                saveNav(p, nav);
                p.closeUI();
                kubbeAc(c, p);

                return;
            }
        }
        else if (parts[0] === "set")
        {
            if (!yetkili(p)) hata("Ayarlar\u0131 de\u011fi\u015ftirme yetkin yok.");
            else st.setNumber("kb.s." + parts[1], Number(parts[2]));
        }

        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}
```
