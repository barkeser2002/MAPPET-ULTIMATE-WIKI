# potion_rain.js — setLabel() (satır 649)

[← potion_rain.js](index.md) · [← Master](../../wiki.md)

```javascript
function setLabel(ctx, id, text) {
    var comp = ctx.get(id);
    if (comp) comp.label(text);
}
```
