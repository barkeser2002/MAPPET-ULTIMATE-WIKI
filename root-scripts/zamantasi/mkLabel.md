# zamantasi.js — mkLabel() (satır 1499)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function mkLabel(ui, text, id, x, y, w, h, color)
{
    var l = ui.label(text).id(id);

    pos(l, x, y, w, h);
    l.color(color === undefined ? 0xc8ffc8 : color);
    l.labelAnchor(0, 0.5);

    return l;
}
```
