# zamankontrol.js — sagaDondur() (satır 57)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function sagaDondur(x, n)
{
    return (x >>> n) | (x << (32 - n));
}
```
