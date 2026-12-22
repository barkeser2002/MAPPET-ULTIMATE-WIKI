# TelsizByPolat.js — satirlariOku() (satır 108)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function satirlariOku(c, anahtar)
{
    var s = String(sunucuDurum(c).getString(anahtar));

    return s.length > 0 ? s.split("\n") : [];
}
```
