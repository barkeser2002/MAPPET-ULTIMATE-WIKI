# eldrixkilik.js — getSelectedName() (satır 450)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function getSelectedName(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return null;
    }

    var key = CFG.STORAGE_PREFIX + p.getName();
    var value = mappet.get(key);

    return (value === null || value === undefined) ? null : String(value);
}
```
