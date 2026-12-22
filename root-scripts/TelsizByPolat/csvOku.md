# TelsizByPolat.js — csvOku() (satır 77)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function csvOku(c, anahtar)
{
    var s = String(sunucuDurum(c).getString(anahtar));

    return s === "" ? [] : s.split(",");
}
```
