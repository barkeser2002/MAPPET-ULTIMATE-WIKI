# codemanbilgisayar.js — mailBul() (satır 856)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailBul(arr, id) {
    if (!id) return null;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}
```
