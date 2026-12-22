# zihingucu.js — staffNotify() (satır 268)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function staffNotify(c, text)
{
    mappet.getLogger().info("[ZIHIN] " + text.replace(/\u00a7./g, ""));

    for (var i = 0; i < STAFF.length; i++)
    {
        var s = c.getServer().getPlayer(STAFF[i]);

        if (s) s.send(CHAT + text);
    }
}
```
