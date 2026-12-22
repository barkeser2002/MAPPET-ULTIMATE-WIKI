# zamankontrol.js — mesajBul() (satır 395)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesajBul(key)
{
    for (var i = 0; i < MESAJLAR.length; i++) if (MESAJLAR[i].key === key) return MESAJLAR[i];
    return null;
}
```
