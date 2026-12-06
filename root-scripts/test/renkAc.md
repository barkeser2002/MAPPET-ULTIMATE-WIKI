# test.js — renkAc() (satır 236)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function renkAc(c, f) {
    var a = (c >>> 24) & 255;
    var r = Math.floor(((c >> 16) & 255) * f);
    var g = Math.floor(((c >> 8) & 255) * f);
    var b = Math.floor((c & 255) * f);
    if (r > 255) r = 255;
    if (g > 255) g = 255;
    if (b > 255) b = 255;
    return ((a << 24) | (r << 16) | (g << 8) | b) >>> 0;
}
```
