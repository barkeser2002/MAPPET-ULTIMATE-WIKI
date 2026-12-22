# amasyalimentalhistory.js — yer() (satır 1218)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sol-üst koordinatla verilir; ekran merkezine göre yerleştirilir
function yer(k, x, y, w, h)
{
    k.rxy(0.5, 0.5).rx(0.5, x + w / 2 - W / 2).ry(0.5, y + h / 2 - H / 2).wh(w, h).anchor(0.5, 0.5);

    return k;
}
```
