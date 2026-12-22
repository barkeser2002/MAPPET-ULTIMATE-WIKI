# athenaarena2.js — athenaFx() (satır 1329)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// canli efekt dongusu
function athenaFx(c)
{
    var p = c.getSubject();

    if (!p)
    {
        var nmv = c.getValue("asName");

        if (nmv) p = c.getServer().getPlayer(String(nmv));
    }

    if (!p) return;

    var name = nm(p);
    var L = jget("as.fx." + name);

    if (!L || String(L.tok) !== String(c.getValue("asTok"))) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("as_fx")) return;

    var st = load(name);

    if (!st) return;

    L.ph = (L.ph || 0) + 1;

    drawFx(ctx.get("as_fx"), st, L, (st.ids || []).length);
    ctx.sendToPlayer();

    if (L.tr && L.tr > 0) L.tr--;

    jset("as.fx." + name, L);

    c.scheduleScript("athenaFx", 2);
}
```
