# animasyonamasyali.js — sayilar() (satır 836)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  POZU MORPH METNİNE YAZMA
// ---------------------------------------------------
function sayilar(a)
{
    var s = [];

    for (var i = 0; i < a.length; i++) s.push((Math.round(a[i] * 4) / 4 + 0).toFixed(2) + "f");

    return s.join(",");
}
```
