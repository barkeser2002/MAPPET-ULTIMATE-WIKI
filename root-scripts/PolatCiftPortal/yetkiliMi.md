# PolatCiftPortal.js — yetkiliMi() (satır 105)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function yetkiliMi(p)
{
    var k = String(p.getName()).toLowerCase();

    if (k === SAHIP_ADI.toLowerCase()) return true;

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (k === String(YETKILILER[i]).toLowerCase()) return true;
    }

    return false;
}
```
