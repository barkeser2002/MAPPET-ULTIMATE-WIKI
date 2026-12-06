# codemanbilgisayar.js — mailIdx() (satır 861)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailIdx(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return i;
    return -1;
}
```
