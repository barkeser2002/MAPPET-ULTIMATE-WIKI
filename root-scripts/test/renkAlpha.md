# test.js — renkAlpha() (satır 221)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function renkAlpha(c, a) {
    return (((a & 255) << 24) | (c & 0xffffff)) >>> 0;
}
```
