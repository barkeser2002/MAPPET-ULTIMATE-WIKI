# test.js — galeriIdx() (satır 3179)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function galeriIdx(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return i;
    return -1;
}
```
