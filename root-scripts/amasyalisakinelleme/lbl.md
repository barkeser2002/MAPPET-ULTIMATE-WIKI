# amasyalisakinelleme.js — lbl() (satır 112)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function lbl(ui, text, x, y, w, h, color) {
    var l = ui.label(text);

    place(l, x, y, w, h);
    l.labelAnchor(0.5);

    if (color !== undefined) {
        l.color(color);
    }
    return l;
}
```
