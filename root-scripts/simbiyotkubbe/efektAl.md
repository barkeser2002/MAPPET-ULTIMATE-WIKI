# simbiyotkubbe.js — efektAl() (satır 107)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektAl(p, ad)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) p.removePotion(po);
    }
    catch (err) { }
}
```
