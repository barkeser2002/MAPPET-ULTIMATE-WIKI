# knullarmy.js — soldiersOf() (satır 118)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function soldiersOf(c, owner)
{
    return toArr(c.getServer().getEntities("@e[tag=kown_" + owner + "]"));
}
```
