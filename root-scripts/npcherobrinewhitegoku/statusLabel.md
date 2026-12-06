# npcherobrinewhitegoku.js — statusLabel() (satır 87)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function statusLabel(ui, id, x, y, width) {
    var label = ui.label("");
    label.labelAnchor(0, 0.5);
    label.id(id).rx(0.5, x - 196).ry(0.5, y - 132).wh(width, 12);
}
```
