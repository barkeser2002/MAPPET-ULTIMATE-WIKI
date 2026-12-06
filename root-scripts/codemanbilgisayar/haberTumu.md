# codemanbilgisayar.js — haberTumu() (satır 777)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function haberTumu(p) {
    var arr = haberleriAl(), a = [];
    for (var j = 0; j < arr.length; j++) a.push(arr[j].id);
    kaydet("pc_news_okunan_" + lk(pName(p)), a);
}
```
