# TelsizByPolat.js — ortaYazi() (satır 253)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function ortaYazi(ui, metin, y, id)
{
    var l = ui.label(metin);

    if (id)
    {
        l.id(id);
    }

    l.rx(0.5, -150).ry(0.5, y).wh(300, 20);
    l.labelAnchor(0.5, 0.5);

    return l;
}
```
