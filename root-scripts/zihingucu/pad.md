# zihingucu.js — pad() (satır 1715)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function pad(ui, id, x, y, w, min, max, value, inc, integer)
{
    var t = ui.trackpad();

    t.id(id);
    t.limit(min, max, integer === true);
    t.increment(inc);
    t.value(value);
    t.rx(0.5, x - PW / 2);
    t.ry(0.5, y - PH / 2);
    t.wh(w, 20);

    return t;
}
```
