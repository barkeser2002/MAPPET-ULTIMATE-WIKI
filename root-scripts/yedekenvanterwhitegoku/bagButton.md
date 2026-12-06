# yedekenvanterwhitegoku.js — bagButton() (satır 56)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function bagButton(ui, id, text, x, y, width, active) {
    var button = ui.button(text);
    button.background((active ? 0xff77374a : 0xff332734) | 0);
    button.id(id).rx(0.5, x - BAG.width / 2).ry(0.5, y - BAG.height / 2).wh(width, 19);
}
```
