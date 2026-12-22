# ezo_kiskac.js — sayilar() (satır 305)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayilar(a) {
    var s = [];
    for (var i = 0; i < a.length; i++) s.push((Math.round(a[i] * 4) / 4 + 0).toFixed(2) + "f");
    return s.join(",");
}
```
