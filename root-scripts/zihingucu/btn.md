# zihingucu.js — btn() (satır 1687)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- GUI bilesenleri
function btn(ui, id, label, x, y, w, h, bg, enabled)
{
    var b = ui.button(label);

    b.id(id);
    b.background(bg);
    b.rx(0.5, x - PW / 2);
    b.ry(0.5, y - PH / 2);
    b.wh(w, h);

    if (enabled === false) b.enabled(false);

    return b;
}
```
