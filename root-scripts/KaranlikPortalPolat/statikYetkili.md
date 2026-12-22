# KaranlikPortalPolat.js — statikYetkili() (satır 269)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Koddaki YETKILILER listesindekiler her şeye yetkilidir
function statikYetkili(ad)
{
    var k = String(ad).toLowerCase();

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (k === String(YETKILILER[i]).toLowerCase()) return true;
    }

    return false;
}
```
