# athenarpmerkezi2.js — handlerImpl() (satır 1862)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](handlerImpl.md) · [sonraki](handlerImpl-3.md)

```javascript
        if (TYPES[gt] && canDept(st, name, TYPES[gt].dept))
        {
            v.nav = "queue";
            v.ft = gt;
            v.fq = "act";
            v.page = 0;
            v.tid = 0;
        }
    }
    else if (last.indexOf("open.") === 0)
    {
        v.tid = parseInt(last.substring(5), 10) || 0;
        v.rep = "";
        v.tpl = 0;
        v.asg = 0;
    }
    else if (last === "back")
    {
        v.tid = 0;
        v.rep = "";
    }
    else if (last.indexOf("fq.") === 0)
    {
        v.fq = last.substring(3);
        v.page = 0;
    }
    else if (last.indexOf("ft.") === 0)
    {
        v.ft = last.substring(3);
        v.page = 0;
    }
    else if (last === "search")
    {
        redraw = false;
    }
    else if (last === "do_search")
    {
        v.page = 0;
    }
    else if (last === "clear")
    {
        v.search = "";
        v.page = 0;
    }
    else if (last === "sort")
    {
        v.sort = SORT_NEXT[v.sort] || "prio";
        v.page = 0;
    }
    else if (last === "prev")
    {
        v.page = Math.max(0, v.page - 1);
    }
    else if (last === "next")
    {
        v.page = v.page + 1;
    }

    // ----- yeni talep formu
    else if (last.indexOf("ntype.") === 0)
    {
        var nt = last.substring(6);
```
