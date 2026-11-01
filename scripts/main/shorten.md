# main.js — shorten() (satır 297)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
function shorten(t, n) {
    if (!t) return "";
    return t.length > n ? t.substring(0, n) + "..." : t;
}
```
