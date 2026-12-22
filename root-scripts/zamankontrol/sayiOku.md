# zamankontrol.js — sayiOku() (satır 1979)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayiOku(deger, varsayilan)
{
    var s = String(deger).replace(",", ".").replace(/^\s+|\s+$/g, "");
    var n = parseFloat(s);

    return isNaN(n) ? varsayilan : n;
}
```
