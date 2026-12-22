# zumrutpazariv2amasyali.js — handler() (satır 1108)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](handler-2.md)

```javascript
// ---------------------------------------------------------------- UI handler
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var name = String(p.getName());
    var last = String(ctx.getLast());
    var data = ctx.getData();
    var v = getView(name);
    var redraw = true;
    var r;

    if (last.indexOf("tab.") === 0)
    {
        v.tab = last.substring(4);
        v.page = 0;
        v.confirm = 0;
        v.fc = 0;
        v.hc = 0;
    }
    else if (last.indexOf("cat.") === 0)
    {
        v.cat = last.substring(4);
        v.page = 0;
        v.confirm = 0;
    }
    else if (last === "search")
    {
        // yazarken ekrani yenileme, sadece degeri sakla
        if (data.has("search")) v.search = String(data.getString("search"));

        redraw = false;
    }
    else if (last === "do_search")
    {
        if (data.has("search")) v.search = String(data.getString("search"));
```
