# simbiyort.js — find() (satır 60)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function find(c, name)
{
    var list = toArr(c.getServer().getEntities("@a[name=" + name + "]"));
    return list.length > 0 ? list[0] : null;
}
```
