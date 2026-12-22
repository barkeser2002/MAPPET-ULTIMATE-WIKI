# amasyalisakinelleme.js — btn() (satır 124)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function btn(ui, text, id, x, y, w, h, bg, tip) {
    var b = ui.button(text);

    b.id(id);
    place(b, x, y, w, h);

    if (bg !== undefined) {
        b.background(bg);
    }
    if (tip) {
        b.tooltip(tip);
    }
    return b;
}
```
