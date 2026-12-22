# asdasdasdad.js — kart() (satır 812)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function kart(B, x, y, w, h, baslikYazi, vurgu) {
    var v = vurgu === undefined ? C_MOR : vurgu;
    B.g.rect(x, y, w, h, argb(C_KART, 255));
    B.g.rect(x, y, 2, h, argb(v, 255));
    if (baslikYazi) B.g.text(baslikYazi, x + 8, y + 4, argb(v, 255));
}
```
