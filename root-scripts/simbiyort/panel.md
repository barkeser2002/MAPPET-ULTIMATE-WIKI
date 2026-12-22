# simbiyort.js — panel() (satır 200)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function panel(c)
{
    var s = c.getSubject();
    var ctx = s.getUIContext();
    var last = ctx.getLast();
    var msg = "";

    if (last === "bond") msg = infect(c, s);
    else if (last === "leave") msg = release(c, s);
    else if (last === "control") msg = toggleControl(c, s);
    else if (last === "rage") msg = toggleRage(c, s);
    else if (last === "wave") msg = darkWave(c, s);
    else if (last === "say") msg = whisper(c, s, ctx.getData().getString("whisper"));
    else if (last === "refresh") msg = "[7Yenilendi.";

    ctx.get("info").label(info(s));
    if (msg !== "") ctx.get("status").label(msg);
}
```
