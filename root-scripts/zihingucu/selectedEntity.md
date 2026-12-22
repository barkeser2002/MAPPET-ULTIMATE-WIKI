# zihingucu.js — selectedEntity() (satır 1532)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function selectedEntity(c, p)
{
    var u = String(mappet.get("mz.selu." + nm(p)) || "");

    if (u.length === 0) return null;

    return c.getServer().entityExists(u) ? c.getServer().getEntity(u) : null;
}
```
