# skull.js — resolvePlayer() (satır 101)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function resolvePlayer(c, key)
{
    var p = c.getSubject();

    if (!p)
    {
        var name = c.getValue(key || "skName");

        if (name) p = c.getServer().getPlayer(String(name));
    }

    return p;
}
```
