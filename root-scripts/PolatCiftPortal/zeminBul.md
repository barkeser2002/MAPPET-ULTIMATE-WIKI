# PolatCiftPortal.js — zeminBul() (satır 475)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  BAKTIĞIN OYUNCUYU BUL
//  Bakış doğrultusuna en yakın oyuncuyu seçer (blok engeli hesaba katılmaz).
// ---------------------------------------------------
// Oyuncunun altındaki zeminin yüksekliğini bulur (havadaysa). Bulamazsa verilen y'yi döndürür.
function zeminBul(world, x, y, z)
{
    try
    {
        var bx = Math.floor(x), bz = Math.floor(z);
        var by = Math.floor(y);

        for (var i = 0; i < 80; i++)
        {
            var b = world.getBlock(bx, by - 1 - i, bz);

            if (!b.isAir()) return by - i;   // bu bloğun üstü zemin
        }
    }
    catch (err) {}

    return y;
}
```
