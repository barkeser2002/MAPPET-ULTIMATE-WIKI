# skull.js — skGuiFx() (satır 865)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function skGuiFx(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    var name = nm(p);
    var G = jget("sk.gfx." + name);

    if (!G || String(G.tok) !== String(c.getValue("skGTok"))) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("sk_fx")) return;

    G.ph = (G.ph || 0) + 1;
    jset("sk.gfx." + name, G);

    drawGuiFx(ctx.get("sk_fx"), G.ph);
    ctx.sendToPlayer();

    c.scheduleScript("skGuiFx", 3);
}
```
