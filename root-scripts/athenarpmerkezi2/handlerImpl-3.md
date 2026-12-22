# athenarpmerkezi2.js — handlerImpl() (satır 1862)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](handlerImpl-2.md) · [sonraki](handlerImpl-4.md)

```javascript
        if (TYPES[nt])
        {
            v.ntype = nt;
            v.form = {};
        }
    }
    else if (last === "nback" || last === "nback2")
    {
        v.ntype = "";
        v.form = {};
    }
    else if (last.indexOf("f.") === 0)
    {
        redraw = false;
    }
    else if (last.indexOf("fp.") === 0)
    {
        var pf = v.ntype ? findField(v.ntype, last.substring(3)) : null;

        if (pf && pf.t === "pick") v.form[pf.k] = ((Math.floor(Number(v.form[pf.k]) || 0)) + 1) % pf.o.length;
    }
    else if (last.indexOf("fplayer.") === 0)
    {
        var plk = last.substring(8);
        var names = [];
        var pl = playersOf(c);

        for (i = 0; i < pl.length; i++)
        {
            if (lower(pl[i].getName()) !== lower(name)) names.push(String(pl[i].getName()));
        }

        if (names.length === 0)
        {
            bad(p, "\u00c7evrimi\u00e7i ba\u015fka oyuncu yok. Ad\u0131 elle yazabilirsin.");
        }
        else
        {
            var cur = -1;

            for (i = 0; i < names.length; i++)
            {
                if (lower(names[i]) === lower(v.form[plk] || "")) cur = i;
            }

            v.form[plk] = names[(cur + 1) % names.length];
        }
    }
    else if (last.indexOf("fcoords.") === 0)
    {
        var pos = p.getPosition();

        v.form[last.substring(8)] = Math.floor(pos.x) + " " + Math.floor(pos.y) + " " + Math.floor(pos.z);
    }
    else if (last === "fsubmit")
    {
        r = createTicket(c, p, v.ntype, v.form);
```
