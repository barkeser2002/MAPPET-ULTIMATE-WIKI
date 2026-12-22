# mask.js — isGM() (satır 142)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function isGM(cf, name)
{
    var low = String(name).toLowerCase();

    for (var i = 0; i < cf.gms.length; i++)
    {
        if (String(cf.gms[i]).toLowerCase() === low) return true;
    }

    return false;
}
```
