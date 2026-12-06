# test.js — dosyaIdx() (satır 3174)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaIdx(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return i;
    return -1;
}
```
