# athenaarena2.js — drawHeart() (satır 767)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawHeart(g, x, y, fav, s)
{
    drawIcon(g, "fav", x, y, s, fav ? C(0xff, 0xff5252) : C(0xff, 0x7d88b4));

    if (fav) R(g, x + s, y + s, s, s, C(0xc0, 0xffcdd2));
}
```
