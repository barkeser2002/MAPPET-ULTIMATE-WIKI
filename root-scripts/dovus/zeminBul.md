# dovus.js — zeminBul() (satır 450)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function zeminBul(w, x, y, z) {
    for (var d = 3; d >= -4; d--) {
        if (blokKati(w, x, y + d - 1, z) && !blokKati(w, x, y + d, z)) return Math.floor(y) + d;
    }
    return y;
}
```
