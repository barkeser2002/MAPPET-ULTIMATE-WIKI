# RadrasyonPatlamasiPolat.js — yetkiliMi() (satır 54)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiliMi(p)
{
    if (YETKILILER.length === 0) return true;

    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}
```
