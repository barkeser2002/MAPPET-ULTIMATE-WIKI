# uzaytasi.js — efektVer() (satır 316)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektVer(e, ad, sure, seviye)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) e.applyPotion(po, sure, seviye, false);
    }
    catch (err) {}
}
```
