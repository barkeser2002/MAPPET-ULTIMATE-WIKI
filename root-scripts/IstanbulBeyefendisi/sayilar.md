# IstanbulBeyefendisi.js — sayilar() (satır 864)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  POZU MORPH METNINE YAZMA
// ---------------------------------------------------
function sayilar(a)
{
    var s = [];

    for (var i = 0; i < a.length; i++) s.push((Math.round(a[i] * 4) / 4 + 0).toFixed(2) + "f");

    return s.join(",");
}
```
