# spatial_interference.js — dugme() (satır 1130)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function dugme(ui, id, yazi, x, y, w, h, arka, ipucu)
{
    var b = ui.button(yazi).id(id);

    yer(b, x, y, w, h);
    b.background(arka);

    if (ipucu) b.tooltip(ipucu, 0);

    return b;
}
```
