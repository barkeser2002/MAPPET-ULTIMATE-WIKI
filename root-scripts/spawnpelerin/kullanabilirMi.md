# spawnpelerin.js — kullanabilirMi() (satır 177)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function kullanabilirMi(p)
{
    return AYAR.kullanicilar.length === 0 || AYAR.kullanicilar.indexOf(lc(p.getName())) >= 0;
}
```
