# Darklord.js — findPlayer() (satır 785)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function findPlayer(c, name)
{
    try
    {
        var p = c.getServer().getPlayer(name);
        if (p) return p;
    }
    catch (e1) {}

    return null;
}
```
