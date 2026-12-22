# amasyalienerjiisini.js — efektVer() (satır 115)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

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
