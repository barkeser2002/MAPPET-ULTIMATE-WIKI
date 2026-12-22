# IstanbulBeyefendisi.js — sahipMi() (satır 100)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahipMi(p)
{
    if (p === null || p === undefined || !p.isPlayer()) return false;

    if (SAHIPLER.length === 0) return true;

    for (var i = 0; i < SAHIPLER.length; i++)
    {
        if (kucuk(p.getName()) === kucuk(SAHIPLER[i])) return true;
    }

    return false;
}
```
