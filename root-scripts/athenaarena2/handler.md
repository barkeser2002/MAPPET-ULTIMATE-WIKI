# athenaarena2.js — handler() (satır 1156)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](handler-2.md)

```javascript
function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("as_grid")) return;

    var name = nm(p);
    var st = load(name);

    if (!st) return;

    var favs = favMap(p);
    var key = String(ctx.getHotkey()), last = String(ctx.getLast());
    var act = null;

    if (key.length > 0) act = keyAct(st, key, favs);
    else if (last === "as_c")
    {
        try
        {
            var l = ctx.getData().getList("as_c");

            if (Math.floor(l.getFloat(4)) === 0) act = hit(st, l.getFloat(0), l.getFloat(1), favs);
        }
        catch (err) { return; }
    }

    if (!act) return;

    var ids = list(st.cat, favs);
    var changed = true;

    if (act.a === "cat")
    {
        st.cat = act.i;
        st.sel = 0;
        st.view = "grid";
        st.v = 0;

        var nid = list(st.cat, favs);

        st.item = nid.length > 0 ? nid[0] : st.item;
```
