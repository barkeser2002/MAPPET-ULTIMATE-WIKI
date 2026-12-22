# athenastore.js — saticiMi() (satır 216)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function saticiMi(p)
{
    var ad = kucuk(p.getName());

    if (ad === kucuk(SATICI)) return true;

    for (var i = 0; i < YONETICILER.length; i++)
    {
        if (kucuk(YONETICILER[i]) === ad) return true;
    }

    return false;
}
```
