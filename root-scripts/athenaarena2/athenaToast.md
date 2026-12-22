# athenaarena2.js — athenaToast() (satır 1300)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// toast mesajini bir sure sonra kaldir
function athenaToast(c)
{
    var p = c.getSubject();

    if (!p)
    {
        var nmv = c.getValue("asName");

        if (nmv) p = c.getServer().getPlayer(String(nmv));
    }

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("as_top")) return;

    var name = nm(p);
    var st = load(name);

    if (!st || String(st.ts) !== String(c.getValue("asTs"))) return;

    st.toast = "";
    save(name, st);
    drawTop(ctx.get("as_top"), st, favMap(p));
    ctx.sendToPlayer();
}
```
