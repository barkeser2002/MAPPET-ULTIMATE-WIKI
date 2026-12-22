# zamankontrol.js — sinirla() (satır 148)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function sinirla(deger, maxDeger)
{
    if (deger > maxDeger) return maxDeger;
    if (deger < -maxDeger) return -maxDeger;

    return deger;
}
```
