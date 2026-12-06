# codemanbilgisayar.js — dosyaBul() (satır 587)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaBul(arr, id) {
    if (!id) return null;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}
```
