# athenarpmerkezi2.js — inboxCommand() (satır 2162)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- bildirim komutlari
function inboxCommand(c, p, st, name, v, last)
{
    var key = "athena.n." + lower(name);
    var list = inboxOf(st, name);
    var i;

    if (last === "n.readall")
    {
        for (i = 0; i < list.length; i++) list[i].s = 1;

        writeJson(st, key, list);

        return;
    }

    if (last === "n.clear")
    {
        st.reset(key);

        return;
    }

    var opening = last.indexOf("n.open.") === 0;
    var nid = parseInt(last.substring(7), 10);
    var found = null;

    for (i = 0; i < list.length; i++)
    {
        if (list[i].d === nid) { found = list[i]; break; }
    }

    if (!found) return;

    found.s = 1;
    writeJson(st, key, list);

    if (opening && found.r)
    {
        var t = getTicket(st, found.r);

        if (t && canView(st, name, t))
        {
            v.nav = (isCreator(name, t) || !isStaff(st, name)) ? "mine" : "queue";
            v.tid = t.id;
            v.rep = "";
            v.page = 0;
        }
        else
        {
            bad(p, "Bu talebe art\u0131k eri\u015femiyorsun.");
        }
    }
}
```
