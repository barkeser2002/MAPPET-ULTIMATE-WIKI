# test.js — renkKarart() (satır 225)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function renkKarart(c, f) {
    var a = (c >>> 24) & 255;
    var r = Math.floor(((c >> 16) & 255) * f);
    var g = Math.floor(((c >> 8) & 255) * f);
    var b = Math.floor((c & 255) * f);
    if (r < 0) r = 0; if (r > 255) r = 255;
    if (g < 0) g = 0; if (g > 255) g = 255;
    if (b < 0) b = 0; if (b > 255) b = 255;
    return ((a << 24) | (r << 16) | (g << 8) | b) >>> 0;
}
```
