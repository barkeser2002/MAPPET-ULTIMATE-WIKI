# soldierboy.js — kullanabilirMi() (satır 258)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function kullanabilirMi(p)
{
    if (cvYoksa(p)) return false;

    return AYAR.sahipler.length === 0 || AYAR.sahipler.indexOf(lc(p.getName())) >= 0;
}
```
