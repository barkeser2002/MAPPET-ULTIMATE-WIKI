# spatial_interference.js — yetkiliMi() (satır 193)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiliMi(p)
{
    var ad = kucuk(p.getName());

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (kucuk(YETKILILER[i]) === ad) return true;
    }

    return false;
}
```
