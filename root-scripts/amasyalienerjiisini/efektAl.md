# amasyalienerjiisini.js — efektAl() (satır 126)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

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
