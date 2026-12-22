# uzaytasi.js — enerjiHarca() (satır 259)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiHarca(p, miktar)
{
    if (sinirsizMi(p)) return true;

    var e = enerjiOku(p);

    if (e < miktar) return false;

    ayarYaz(p, "uz_e", e - miktar);
    ayarYaz(p, "uz_et", simdi());

    return true;
}
```
