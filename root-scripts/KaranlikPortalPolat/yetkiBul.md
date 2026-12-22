# KaranlikPortalPolat.js — yetkiBul() (satır 255)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiBul(c, ad)
{
    var l = yetkiListesi(c);
    var k = String(ad).toLowerCase();

    for (var i = 0; i < l.length; i++)
    {
        if (l[i].ad.toLowerCase() === k) return l[i];
    }

    return null;
}
```
