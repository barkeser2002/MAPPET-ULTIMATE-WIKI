# codemanbilgisayar.js — dosyaCocuklar() (satır 596)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaCocuklar(arr, parent) {
    var out = [];
    for (var i = 0; i < arr.length; i++) if (str(arr[i].parent) === str(parent)) out.push(arr[i]);
    return dosyaSirala(out);
}
```
