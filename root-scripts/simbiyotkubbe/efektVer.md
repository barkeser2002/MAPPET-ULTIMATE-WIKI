# simbiyotkubbe.js — efektVer() (satır 96)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektVer(p, ad, sure, seviye)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) p.applyPotion(po, sure, seviye, false);
    }
    catch (err) { }
}
```
