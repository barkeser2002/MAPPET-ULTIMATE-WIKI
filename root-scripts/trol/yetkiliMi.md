# trol.js — yetkiliMi() (satır 109)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function yetkiliMi(p)
{
    var ad = String(p.getName()).toLowerCase();

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (ad === String(YETKILILER[i]).toLowerCase()) return true;
    }

    return false;
}
```
