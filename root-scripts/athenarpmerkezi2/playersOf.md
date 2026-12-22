# athenarpmerkezi2.js — playersOf() (satır 219)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function playersOf(c)
{
    var out = [];
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) out.push(l.get(i));

    return out;
}
```
