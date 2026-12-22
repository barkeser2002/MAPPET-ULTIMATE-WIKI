# amasyalienerjiisini.js — handler() (satır 1468)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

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
        else if (parts[0] === "set") st.setNumber("eb_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "eb_s_" + parts[1];

            st.setNumber(key, num(st, key, 0) === 1 ? 0 : 1);
        }
        else if (parts[0] === "mk" && parts[1] === "del")
        {
            var mk = isaretOku(st);

            mk.splice(Number(parts[2]), 1);
            isaretYaz(st, mk);
        }
        else if (parts[0] === "ac")
        {
            if (parts[1] === "mark") { if (isaretEkle(c, p)) toast(nav, "Hedef i\u015faretlendi."); else toast(nav, "\u0130\u015faretlenemedi (bak\u0131\u015f\u0131n bir hedefe m\u00fc?).", TH.orange); }
            else if (parts[1] === "fire") { kapat = atesEt(c, p); if (!kapat) toast(nav, "Ate\u015f edilemedi.", TH.orange); }
            else if (parts[1] === "quick")
            {
                var mk2 = isaretOku(st);

                isaretYaz(st, []);
                kapat = atesEt(c, p);
                isaretYaz(st, mk2);
```
