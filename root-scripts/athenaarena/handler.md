# athenaarena.js — handler() (satır 1415)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx) return;

    if (ctx.isClosed())
    {
        var cv = getView(String(p.getName()));

        cv.on = false;
        setView(String(p.getName()), cv);

        return;
    }

    var X = makeX(c, p);

    X.ctx = ctx;
    X.data = ctx.getData();
    X.last = String(ctx.getLast());

    absorb(X);

    var parts = X.last.split(".");
    var verb = parts[0];
    var redraw = true;

    if (verb === "in" || !ACT[verb])
    {
        redraw = false;
    }
    else
    {
        var r;

        try
        {
            r = ACT[verb](X, parts);
        }
        catch (err)
        {
            mappet.getLogger().error("ARENA i\u015flem hatas\u0131 (" + X.last + "): " + err);
            r = res(false, "\u0130\u015flem s\u0131ras\u0131nda bir hata olu\u015ftu.");
        }

        if (r === false) redraw = false;
        else if (r && r.text !== undefined) toast(X, r);
    }

    setView(X.name, X.v);

    if (redraw) render(c, p);
}
```
