# athenarpmerkezi2.js — handlerImpl() (satır 1862)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](handlerImpl-2.md)

```javascript
function handlerImpl(c, p)
{
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var st = states(c);
    var name = String(p.getName());
    var last = String(ctx.getLast());
    var data = ctx.getData();
    var v = getView(name);
    var redraw = true;
    var i, r;

    // yazilan metinleri taslaga isle (yeniden cizimde kaybolmasin)
    if (data.has("rep")) v.rep = String(data.getString("rep"));
    if (data.has("search")) v.search = String(data.getString("search"));
    if (data.has("rname")) v.rolename = String(data.getString("rname"));

    if (v.ntype && TYPES[v.ntype])
    {
        var fs = TYPES[v.ntype].fields;

        for (i = 0; i < fs.length; i++)
        {
            if (fs[i].t !== "pick" && data.has("f." + fs[i].k)) v.form[fs[i].k] = String(data.getString("f." + fs[i].k));
        }
    }

    // ----- gezinme
    if (last.indexOf("nav.") === 0)
    {
        v.nav = last.substring(4);
        v.page = 0;
        v.apage = 0;
        v.tid = 0;
        v.rep = "";
    }
    else if (last === "close")
    {
        setView(name, v);
        p.closeUI();

        return;
    }
    else if (last.indexOf("go.") === 0)
    {
        var gt = last.substring(3);
```
