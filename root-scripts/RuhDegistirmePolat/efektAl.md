# RuhDegistirmePolat.js — efektAl() (satır 86)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektAl(p, ad)
{
    try
    {
        var po = mappet.getPotion(ad);

        if (po !== null && po !== undefined) p.removePotion(po);
    }
    catch (err) {}
}
```
