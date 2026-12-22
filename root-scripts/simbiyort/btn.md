# simbiyort.js — btn() (satır 141)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  PANEL
// ---------------------------------------------------------------------
function btn(ui, label, id, rx, ry, w, ax, color)
{
    var b = ui.button(label).id(id);

    b.rxy(rx, ry).wh(w, 18).anchor(ax, 0.5);
    b.background(color);
}
```
