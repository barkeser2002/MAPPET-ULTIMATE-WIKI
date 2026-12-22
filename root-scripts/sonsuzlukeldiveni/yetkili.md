# sonsuzlukeldiveni.js — yetkili() (satır 218)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkili(p)
{
    return AYAR.sahipler.length === 0 || AYAR.sahipler.indexOf(lc(p.getName())) >= 0;
}
```
