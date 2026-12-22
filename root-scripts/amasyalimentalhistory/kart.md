# amasyalimentalhistory.js — kart() (satır 1279)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function kart(B, x, y, w, h, baslik, vurgu)
{
    var v = vurgu === undefined ? C_MOR : vurgu;

    B.g.rect(x, y, w, h, argb(C_KART, 255));
    B.g.rect(x, y, 2, h, argb(v, 255));

    if (baslik) B.g.text(baslik, x + 8, y + 4, argb(v, 255));
}
```
