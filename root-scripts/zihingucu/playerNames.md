# zihingucu.js — playerNames() (satır 1730)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function playerNames(c, p)
{
    var all = c.getServer().getAllPlayers(), out = [];

    for (var i = 0; i < all.length; i++)
    {
        var t = all[i];

        if (!t || t.isSame(p)) continue;

        out.push(nm(t));
    }

    out.sort();

    return out;
}
```
