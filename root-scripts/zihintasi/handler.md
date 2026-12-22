# zihintasi.js — handler() (satır 1551)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](handler-2.md)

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
        var data = ctx.getData();

        for (var i = 0; i < nav.fields.length; i++)
        {
            try { nav.d[nav.fields[i]] = String(data.getString(nav.fields[i])); } catch (e1) { }
        }

        var parts = id.split(":");
        var kapat = false;

        if (parts[0] === "in.msg") { saveNav(p, nav); return; }

        if (parts[0] === "tab") nav.tab = parts[1];
        else if (parts[0] === "sel") st.setNumber("zt_sel", Number(parts[1]));
        else if (parts[0] === "set") st.setNumber("zt_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "zt_s_" + parts[1];

            st.setNumber(key, num(st, key, 1) === 1 ? 0 : 1);
        }
        else if (parts[0] === "ses")
        {
            var msg = String(nav.d["in.msg"] || "").replace(/[\u00a7\r\n]/g, " ").replace(/^\s+|\s+$/g, "");

            if (msg.length < 2) toast(nav, "\u00d6nce bir mesaj yaz.", TH.red);
            else
            {
                st.setString("zt_msg", msg.substring(0, 80));

                var ay = ayarOku(st);
                var hd = hedefAl(p, ay.rng, ay);
```
