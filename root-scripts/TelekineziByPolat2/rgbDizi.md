# TelekineziByPolat2.js — rgbDizi() (satır 35)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  RENK YARDIMCILARI (oyuncuya ozel)
// ---------------------------------------------------
function rgbDizi(n)
{
    n = Math.floor(Number(n)) & 0xffffff;

    // reddust'ta R = 0 olursa partikul kirmizi cizilir, o yuzden en az 0.01
    return [Math.max(((n >> 16) & 255) / 255, 0.01), ((n >> 8) & 255) / 255, (n & 255) / 255];
}
```
