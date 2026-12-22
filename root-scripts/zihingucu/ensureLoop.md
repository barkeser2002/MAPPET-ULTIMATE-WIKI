# zihingucu.js — ensureLoop() (satır 780)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- dongu (token'li)
function ensureLoop(c, p)
{
    var name = nm(p);
    var L = jget("mz.loop." + name) || { tok: 0, age: 0, read: null };

    if (L.run && worldTime(p) - (L.t || 0) <= 40) return;

    L.tok = (L.tok || 0) + 1;
    L.t = worldTime(p);
    L.run = true;
    jset("mz.loop." + name, L);

    c.setValue("mzName", name);
    c.setValue("mzTok", String(L.tok));
    c.scheduleScript("mzTick", 2);
}
```
