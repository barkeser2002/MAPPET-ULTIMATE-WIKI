# HologramByPolat.js — sayiOku() (satır 54)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayiOku(metin, varsayilan)
{
    var v = parseFloat(String(metin).replace(",", ".").trim());

    return isNaN(v) ? varsayilan : v;
}
```
