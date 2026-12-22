# soldierboy.js — efektAl() (satır 172)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function efektAl(h, ad)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) h.removePotion(po);
    }
    catch (err) { }
}
```
