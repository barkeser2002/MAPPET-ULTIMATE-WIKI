# soldierboy.js — yonetici() (satır 265)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function yonetici(p)
{
    if (AYAR.yoneticiler.length > 0) return AYAR.yoneticiler.indexOf(lc(p.getName())) >= 0;

    return AYAR.sahipler.length === 0 || AYAR.sahipler.indexOf(lc(p.getName())) >= 0;
}
```
