# skull.js — startGuiFx() (satır 851)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function startGuiFx(c, p)
{
    var name = nm(p);
    var G = jget("sk.gfx." + name) || { tok: 0, ph: 0 };

    G.tok = (G.tok || 0) + 1;
    G.ph = 0;
    jset("sk.gfx." + name, G);

    c.setValue("skName", name);
    c.setValue("skGTok", String(G.tok));
    c.scheduleScript("skGuiFx", 3);
}
```
