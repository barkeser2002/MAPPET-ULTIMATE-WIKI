# uzaytasi.js — efektStili() (satır 285)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  EFEKTLER
// ---------------------------------------------------------------------
function efektStili(p)
{
    var i = ayarSayi(p, "uz_efekt", 0);

    return EFEKT_STILLERI[(i >= 0 && i < EFEKT_STILLERI.length) ? i : 0];
}
```
