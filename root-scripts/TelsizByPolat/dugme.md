# TelsizByPolat.js — dugme() (satır 289)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function dugme(ui, metin, id, x, y, w)
{
    var b = ui.button(metin);

    b.id(id);
    b.rx(0.5, x).ry(0.5, y).wh(w, 20);

    return b;
}
```
