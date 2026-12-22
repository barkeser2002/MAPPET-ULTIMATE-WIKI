# YaziStiliByPolat.js — yer() (satır 25)

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yer(comp, x, y, w, h)
{
    comp.rx(0.5, Math.round(x - GUI_W / 2)).ry(0.5, Math.round(y - GUI_H / 2)).wh(Math.round(w), Math.round(h));

    return comp;
}
```
