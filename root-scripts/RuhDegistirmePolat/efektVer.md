# RuhDegistirmePolat.js — efektVer() (satır 75)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektVer(p, ad, sure, seviye)
{
    try
    {
        var po = mappet.getPotion(ad);

        if (po !== null && po !== undefined && p.isLivingBase()) p.applyPotion(po, sure, seviye, false);
    }
    catch (err) {}
}
```
