# zihingucu.js — startGuiFx() (satır 1871)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function startGuiFx(c, p)
{
    var name = nm(p);
    var G = jget("mz.gfx." + name) || { tok: 0, ph: 0 };

    G.tok = (G.tok || 0) + 1;
    G.ph = 0;
    jset("mz.gfx." + name, G);

    c.setValue("mzName", name);
    c.setValue("mzGTok", String(G.tok));
    c.scheduleScript("mzGuiFx", 3);
}
```
