# NPCPolat.js — sayiOku() (satır 2055)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayiOku(metin, varsayilan)
{
    var v = parseFloat(String(metin).replace(",", ".").trim());

    return isNaN(v) ? varsayilan : v;
}
```
