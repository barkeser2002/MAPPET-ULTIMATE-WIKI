# evren.js — findOnline() (satır 378)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function findOnline(c, name)
{
    var list = c.getServer().getAllPlayers();
    var n = lc(name);

    for (var i = 0; i < list.size(); i++)
    {
        var p = list.get(i);

        if (p && lc(p.getName()) === n) return p;
    }

    return null;
}
```
