# test.js — kisalt() (satır 170)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function kisalt(s, n) {
    s = String(s === null || s === undefined ? "" : s);
    if (n <= 3) return s.substring(0, n);
    return s.length > n ? s.substring(0, n - 2) + ".." : s;
}
```
