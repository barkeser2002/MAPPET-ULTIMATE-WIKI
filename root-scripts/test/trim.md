# test.js — trim() (satır 166)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function trim(s) {
    return String(s === null || s === undefined ? "" : s).replace(/^\s+|\s+$/g, "");
}
```
