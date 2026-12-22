# kaosparcalama.js — kullanabilirMi() (satır 196)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function kullanabilirMi(p)
{
    return AYAR.kullanicilar.length === 0 || AYAR.kullanicilar.indexOf(lc(p.getName())) >= 0;
}
```
