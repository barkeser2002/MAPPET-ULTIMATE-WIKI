# codemanskilltree.js — renkA() (satır 241)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function renkA(c, a, k) {
    var r = Math.floor(c / 65536) % 256, g = Math.floor(c / 256) % 256, b = c % 256;
    return argb(a, r * k, g * k, b * k);
}
```
