# eldrixkilik.js — setSelectedName() (satır 462)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function setSelectedName(c, name) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    var key = CFG.STORAGE_PREFIX + p.getName();
    mappet.set(key, name);
}
```
