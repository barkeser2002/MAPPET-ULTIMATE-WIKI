# skull.js — toggle() (satır 761)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function toggle(ui, id, label, x, y, w, state)
{
    var t = ui.toggle(label);

    t.id(id);
    t.state(state);
    t.rx(0.5, x - PW / 2);
    t.ry(0.5, y - PH / 2);
    t.wh(w, 20);

    return t;
}
```
