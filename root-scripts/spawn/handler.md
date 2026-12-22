# spawn.js — handler() (satır 1534)

[← spawn.js](index.md) · [← Master](../../wiki.md)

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

        var st = p.getStates();
        var nav = getNav(p);
        var parts = id.split(":");
        var kapat = false;

        if (parts[0] === "tab") nav.tab = parts[1];
        else if (parts[0] === "set") st.setNumber("hs_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "hs_s_" + parts[1];
            var def = (parts[1] === "lethal" || parts[1] === "lore") ? 0 : 1;

            st.setNumber(key, num(st, key, def) === 1 ? 0 : 1);
        }
        else if (parts[0] === "do")
        {
            if (parts[1] === "aura")
            {
                if (!kullanabilirMi(p)) toast(nav, "Yetkin yok.", TH.red);
                else if (auraAcik(st)) auraKapat(c, p);
                else if (!auraAc(c, p)) toast(nav, "Aura a\u00e7\u0131lamad\u0131.", TH.orange);
            }
            else if (parts[1] === "rezerv")
            {
                st.setNumber("hs_res", AYAR.rezervBaslangic);
                toast(nav, "Rezerv yenilendi.");
            }
            else
            {
                var ok = false;

                if (parts[1] === "patlama") ok = patlamaAt(c, p);
                else if (parts[1] === "ates") ok = atesAt(c, p);
                else if (parts[1] === "isin") ok = isinAt(c, p);
```
