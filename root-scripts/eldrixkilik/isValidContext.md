# eldrixkilik.js — isValidContext() (satır 500)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function isValidContext(c) {
    if (c === null || c === undefined) {
        return false;
    }

    var p = c.getSubject();
    if (p === null || p === undefined) {
        return false;
    }

    return true;
}
```
