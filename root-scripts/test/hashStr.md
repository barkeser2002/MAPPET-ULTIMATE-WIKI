# test.js — hashStr() (satır 247)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function hashStr(s) {
    s = String(s === null || s === undefined ? "" : s);
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return Math.abs(h);
}
```
