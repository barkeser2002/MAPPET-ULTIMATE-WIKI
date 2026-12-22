# KaranlikKollar.js — yetkiVar() (satır 723)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------
function yetkiVar(p)
{
    if (YETKILILER.length === 0) return true;

    var k = String(p.getName()).toLowerCase();

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (String(YETKILILER[i]).toLowerCase() === k) return true;
    }

    return false;
}
```
