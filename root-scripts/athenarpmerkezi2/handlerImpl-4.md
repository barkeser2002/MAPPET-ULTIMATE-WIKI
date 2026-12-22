# athenarpmerkezi2.js — handlerImpl() (satır 1862)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](handlerImpl-3.md)

```javascript
        if (r.ok)
        {
            good(p, r.msg);
            v.ntype = "";
            v.form = {};
            v.nav = "mine";
            v.fq = "act";
            v.page = 0;
            v.tid = r.id;
        }
        else
        {
            bad(p, r.msg);
        }
    }

    // ----- talep islemleri
    else if (last.indexOf("t.") === 0 && v.tid)
    {
        ticketCommand(c, p, st, name, v, last.substring(2));
    }

    // ----- bildirimler
    else if (last === "n.readall" || last === "n.clear" || last.indexOf("n.read.") === 0 || last.indexOf("n.open.") === 0)
    {
        inboxCommand(c, p, st, name, v, last);
    }

    // ----- yonetim
    else if (last.indexOf("a.") === 0)
    {
        adminCommand(c, p, st, name, v, last);
    }
    else
    {
        redraw = false;
    }

    setView(name, v);

    if (redraw) render(c, p);
}
```
