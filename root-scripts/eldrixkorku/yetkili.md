# eldrixkorku.js — yetkili() (satır 161)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkili(player)
{
    if (YETKILILER.length === 0) return true;

    var ad = kucuk(player.getName());

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (kucuk(YETKILILER[i]) === ad) return true;
    }

    return false;
}
```
