# teknolojiamasyali.js — mkBtn() (satır 1237)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function mkBtn(ui, label, id, x, y, w, h, color, tip)
{
    var b = ui.button(label).id(id);

    pos(b, x, y, w, h);
    b.background(color);

    if (tip) b.tooltip(tip);

    return b;
}
```
