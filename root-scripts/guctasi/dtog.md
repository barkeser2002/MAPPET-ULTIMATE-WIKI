# guctasi.js — dtog() (satır 1006)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// acik/kapali secim dugmesi
function dtog(g, ui, id, x, y, w, h, label, active, col)
{
    if (active) g.shadow(x - 1, y - 1, w + 2, h + 2, C(0x60, col), C(0x00, col), 4);

    g.gradient(x, y, w, h, C(0xff, active ? mix(col, 0xffffff, 0.2) : 0x241a36), C(0xff, active ? dark(col) : 0x120b1e));
    edge(g, x, y, w, h, active ? lite(col) : 0x4a3466, 0xa0);
    T(g, label, x + w / 2, y + Math.floor((h - 8) / 2), active ? 0xffffff : 0xb0a0c8, 0.5);

    var b = ui.button("").id(id).noBackground();

    A(b, x, y, w, h);
}
```
