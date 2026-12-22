# teknolojiamasyali.js — mkLabel() (satır 1249)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function mkLabel(ui, text, id, x, y, w, h, color)
{
    var l = ui.label(text).id(id);

    pos(l, x, y, w, h);
    l.color(color === undefined ? 0xa8f4ff : color);
    l.labelAnchor(0, 0.5);

    return l;
}
```
