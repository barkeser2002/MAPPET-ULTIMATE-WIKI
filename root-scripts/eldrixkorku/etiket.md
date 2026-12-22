# eldrixkorku.js — etiket() (satır 2938)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function etiket(ui, id, metin, x, y, w, h, renk, hiza)
{
    var l = ui.label(metin);

    if (id) l.id(id);

    yer(l, x, y, w, h);
    l.color(renk === undefined ? 0xFFFFFF : renk);
    l.labelAnchor(hiza === undefined ? 0 : hiza, 0.5);

    return l;
}
```
