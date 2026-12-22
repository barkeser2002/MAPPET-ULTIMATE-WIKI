# soldierboy.js — handler() (satır 1879)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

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
        else if (parts[0] === "set") st.setNumber("sb_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "sb_s_" + parts[1];
            var def = parts[1] === "lethal" ? 0 : 1;

            st.setNumber(key, num(st, key, def) === 1 ? 0 : 1);
        }
        else if (parts[0] === "do")
        {
            if (parts[1] === "sarj")
            {
                if (!kullanabilirMi(p)) toast(nav, "Yetkin yok.", TH.red);
                else if (sarjDevam(st)) sarjDurdur(c, p, st);
                else if (!sarjBaslat(c, p, st)) toast(nav, "\u015earj ba\u015flat\u0131lamad\u0131.", TH.orange);
            }
            else if (parts[1] === "patlama")
            {
                if (patlamaBaslat(c, p)) kapat = true;
                else toast(nav, "Patlama ba\u015flat\u0131lamad\u0131 (eylem \u00e7ubu\u011funa bak).", TH.orange);
            }
        }
        else if (parts[0] === "cv")
        {
            if (!yonetici(p)) toast(nav, "Yetkin yok.", TH.red);
            else if (parts[1] === "geri") { cvGeriVer(c, parts[2]); toast(nav, "G\u00fc\u00e7 geri verildi."); }
            else if (parts[1] === "sup")
            {
```
