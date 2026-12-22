# amasyalimentalhistory.js — efektVer() (satır 807)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektVer(h, ad, sure, seviye)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) h.applyPotion(po, sure, seviye, false);
    }
    catch (err) {}
}
```
