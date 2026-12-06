# codemanbilgisayar.js — okunmamisHaber() (satır 764)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function okunmamisHaber(p) {
    var arr = haberleriAl(), a = okunanHaberler(p), m = {}, n = 0;
    for (var i = 0; i < a.length; i++) m[a[i]] = 1;
    for (var j = 0; j < arr.length; j++) if (!m[arr[j].id]) n++;
    return n;
}
```
