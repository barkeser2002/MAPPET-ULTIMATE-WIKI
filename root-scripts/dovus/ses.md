# dovus.js — ses() (satır 86)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function ses(S, id, x, y, z, v, pt) {
    if (!S.w || !id) return;
    try { S.w.playSound("minecraft:" + id, x, y, z, v * CONFIG.sesCarpani, pt); } catch (e) {}
}
```
