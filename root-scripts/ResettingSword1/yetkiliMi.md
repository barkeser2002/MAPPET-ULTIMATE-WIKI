# ResettingSword1.js — yetkiliMi() (satır 31)

[← ResettingSword1.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function yetkiliMi(p)
{
    if (YETKILILER.length === 0) return true;

    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}
```
