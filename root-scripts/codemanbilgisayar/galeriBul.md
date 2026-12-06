# codemanbilgisayar.js — galeriBul() (satır 722)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function galeriBul(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}
```
