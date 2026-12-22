# zihingucu.js — resolvePlayer() (satır 152)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function resolvePlayer(c)
{
    var p = c.getSubject();

    if (!p)
    {
        var name = c.getValue("mzName");

        if (name) p = c.getServer().getPlayer(String(name));
    }

    return p;
}
```
