# doom.js — yetkili() (satır 430)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkili(p)
{
    if (CFG.herkesKullansin) return true;

    var isim = isimAl(p).toLowerCase();

    for (var i = 0; i < CFG.yetkililer.length; i++)
    {
        if (String(CFG.yetkililer[i]).toLowerCase() === isim) return true;
    }

    return false;
}
```
