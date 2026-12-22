# teknolojiamasyali.js — refreshPlayers() (satır 92)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function refreshPlayers(c)
{
    PL = {};

    var list = toArr(c.getServer().getEntities("@a"));

    for (var i = 0; i < list.length; i++) PL[list[i].getName()] = list[i];
}
```
