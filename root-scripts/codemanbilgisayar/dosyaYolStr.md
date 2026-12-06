# codemanbilgisayar.js — dosyaYolStr() (satır 614)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaYolStr(arr, id) {
    var y = dosyaYol(arr, id), s = "/";
    for (var i = 0; i < y.length; i++) s += (i ? "/" : "") + y[i].ad;
    return s;
}
```
