# spawnpelerin.js — efektVer() (satır 124)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektVer(h, ad, sure, seviye)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined && h.isLivingBase()) h.applyPotion(po, sure, seviye, false);
    }
    catch (err) { }
}
```
