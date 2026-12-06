# codemanskilltree.js — argb() (satır 237)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function argb(a, r, g, b) {
    return Math.round(sinir(a, 0, 255)) * 16777216 + Math.round(sinir(r, 0, 255)) * 65536 +
        Math.round(sinir(g, 0, 255)) * 256 + Math.round(sinir(b, 0, 255));
}
```
