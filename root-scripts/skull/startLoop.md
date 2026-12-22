# skull.js — startLoop() (satır 311)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- guc dongusu
function startLoop(c, p, fresh)
{
    var name = nm(p);
    var L = jget("sk.loop." + name) || { tok: 0 };

    L.tok = (L.tok || 0) + 1;

    if (fresh)
    {
        L.age = 0;
        L.hits = 0;
        L.names = [];
        L.cd = 0;
        L.until = 0;
        L.ax = 0; L.ay = 0; L.az = 0; L.has = false;
    }

    L.run = true;
    jset("sk.loop." + name, L);

    c.setValue("skName", name);
    c.setValue("skTok", String(L.tok));
    c.scheduleScript("skTick", 2);
}
```
