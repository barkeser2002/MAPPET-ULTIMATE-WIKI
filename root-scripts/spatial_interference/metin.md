# spatial_interference.js — metin() (satır 1120)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function metin(ui, icerik, x, y, w, h, renk)
{
    var t = ui.text(icerik);

    yer(t, x, y, w, h);
    t.color(renk === undefined ? 0xA7B3C2 : renk, false);

    return t;
}
```
