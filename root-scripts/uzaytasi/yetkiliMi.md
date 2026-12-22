# uzaytasi.js — yetkiliMi() (satır 130)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiliMi(p)
{
    return AYAR.yetkililer.length === 0 || AYAR.yetkililer.indexOf(lc(p.getName())) >= 0;
}
```
