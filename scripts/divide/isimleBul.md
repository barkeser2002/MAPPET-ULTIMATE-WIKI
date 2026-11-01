# divide.js — isimleBul() (satır 41)

[← divide.js](index.md) · [← Master](../../wiki.md)

```javascript
function isimleBul(c, isim) {
    var list = c.getServer().getEntities("@a[name=" + isim + "]");

    if (!list || list.size() === 0) return null;

    return list.get(0);
}
```
