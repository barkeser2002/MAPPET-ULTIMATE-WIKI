# asdasdasdad.js — dunya() (satır 211)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function dunya(c, h) {
    try { var w = h.getWorld(); if (w !== null && w !== undefined) return w; } catch (err) {}
    return c.getWorld();
}
```
