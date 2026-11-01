# chroma_trail.js — makeState() (satır 151)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function makeState(id, meta) {
    try {
        var s = mappet.createBlockState(String(id), Number(meta));
        if (s && !s.isAir()) return s;
    } catch (e) {}
    return null;
}
```
