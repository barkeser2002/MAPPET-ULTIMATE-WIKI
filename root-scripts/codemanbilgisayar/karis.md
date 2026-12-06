# codemanbilgisayar.js — karis() (satır 246)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function karis(c1, c2, t) {
    var a1 = (c1 >>> 24) & 255, r1 = (c1 >> 16) & 255, g1 = (c1 >> 8) & 255, b1 = c1 & 255;
    var a2 = (c2 >>> 24) & 255, r2 = (c2 >> 16) & 255, g2 = (c2 >> 8) & 255, b2 = c2 & 255;
    return (((R(a1 + (a2 - a1) * t) & 255) << 24) | ((R(r1 + (r2 - r1) * t) & 255) << 16) |
        ((R(g1 + (g2 - g1) * t) & 255) << 8) | (R(b1 + (b2 - b1) * t) & 255)) | 0;
}
```
