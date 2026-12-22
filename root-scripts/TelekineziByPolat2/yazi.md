# TelekineziByPolat2.js — yazi() (satır 446)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function yazi(ui, metin, x, y, w, h, renk)
{
    var l = ortala(ui.label(metin), x, y, w, h);

    l.labelAnchor(0.5, 0.5);

    if (renk !== undefined) l.color(renk);

    return l;
}
```
