# arcade.js — resolvePlayer() (satır 4104)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
function resolvePlayer(c)
{
    var p = c.getSubject();

    if (!p)
    {
        var name = c.getValue("arcName");

        if (name) p = c.getServer().getPlayer(String(name));
    }

    return p;
}
```
