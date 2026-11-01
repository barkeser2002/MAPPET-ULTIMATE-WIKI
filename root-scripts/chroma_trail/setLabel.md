# chroma_trail.js — setLabel() (satır 873)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function setLabel(ctx, id, text) {
    var comp = ctx.get(id);
    if (comp) comp.label(text);
}
```
