# chroma_trail.js — trim() (satır 133)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function trim(s) {
    return String(s === null || s === undefined ? "" : s).replace(/^\s+|\s+$/g, "");
}
```
