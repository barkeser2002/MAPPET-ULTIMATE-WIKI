# chroma_trail.js — at() (satır 808)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function at(comp, x, y, w, h) {
    return comp.rx(0.5, x - UI_W / 2).ry(0.5, y - UI_H / 2).wh(w, h).anchor(0, 0);
}
```
