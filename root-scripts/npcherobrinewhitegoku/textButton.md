# npcherobrinewhitegoku.js — textButton() (satır 81)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function textButton(ui, id, label, x, y, width, color) {
    var button = ui.button(label);
    button.background(color | 0);
    button.id(id).rx(0.5, x - 196).ry(0.5, y - 132).wh(width, 20);
}
```
