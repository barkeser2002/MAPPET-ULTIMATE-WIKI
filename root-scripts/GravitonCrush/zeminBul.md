# GravitonCrush.js — zeminBul() (satır 104)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hedefin altindaki zemin blogunun y degeri
function zeminBul(w, x, yy, z)
{
    var bx = Math.floor(x), bz = Math.floor(z);

    for (var y = Math.floor(yy) + 3; y > Math.floor(yy) - 15; y--)
    {
        var b = w.getBlock(bx, y, bz);

        if (b !== null && !b.isAir()) { return y; }
    }

    return Math.floor(yy);
}
```
