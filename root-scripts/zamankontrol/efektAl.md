# zamankontrol.js — efektAl() (satır 652)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektAl(e, ad)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) e.removePotion(po);
    }
    catch (err) {}
}
```
