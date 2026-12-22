# guctasi.js — dbtn() (satır 986)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// gradyanli dugme (cizim) + seffaf tiklama katmani
function dbtn(g, ui, id, x, y, w, h, label, col, on, tip)
{
    var c1 = on ? lite(col) : 0x3a3a44;
    var c2 = on ? dark(col) : 0x1e1e26;

    g.gradient(x, y, w, h, C(0xff, mix(c1, col, 0.55)), C(0xff, mix(c2, col, 0.3)));
    g.rect(x, y, w, 1, C(0x90, 0xffffff));
    g.rect(x, y + h - 1, w, 1, C(0x80, 0x000000));
    edge(g, x, y, w, h, on ? lite(col) : 0x2a2a30, 0x70);
    T(g, label, x + w / 2, y + Math.floor((h - 8) / 2), on ? 0xffffff : 0x70707a, 0.5);

    var b = ui.button("").id(id).noBackground();

    A(b, x, y, w, h);

    if (tip) b.tooltip(tip);
    if (!on) b.enabled(false);
}
```
