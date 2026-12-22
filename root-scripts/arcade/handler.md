# arcade.js — handler() (satır 4080)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tum arayuz girdileri buraya gelir
function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var g = G[curGame(p)];

    if (!g) return;

    try
    {
        g.input(c, p, ctx, String(ctx.getHotkey()), String(ctx.getLast()));
    }
    catch (err)
    {
        mappet.getLogger().error("ARCADE input hata: " + err);
    }
}
```
