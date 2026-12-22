# eldrixkorku.js — ortaEtiket() (satır 1888)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function ortaEtiket(ui, metin, dy, renk, genislik)
{
    var l = ui.label(metin);

    l.rx(0.5).ry(0.5, Math.round(dy)).wh(genislik || 400, 12).anchor(0.5, 0.5);
    l.labelAnchor(0.5, 0.5);
    l.color(renk);

    return l;
}
```
