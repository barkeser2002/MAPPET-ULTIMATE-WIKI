# zamantasi.js — refreshPlayers() (satır 100)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function refreshPlayers(c)
{
    PL = {};

    var list = toArr(c.getServer().getEntities("@a"));

    for (var i = 0; i < list.length; i++) PL[list[i].getName()] = list[i];
}
```
