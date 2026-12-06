# test.js — metinCiz() (satır 1339)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function metinCiz(G, metin, x, y, maxKar, maxSatir, renk, satirH) {
    var ls = sar(metin, maxKar, maxSatir);
    if (!satirH) satirH = 10;
    for (var i = 0; i < ls.length; i++) G.text(ls[i], x, y + i * satirH, renk, 0, 0);
    return ls.length * satirH;
}
```
