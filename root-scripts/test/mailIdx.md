# test.js — mailIdx() (satır 3169)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  LISTE YARDIMCILARI
// =====================================================================
function mailIdx(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return i;
    return -1;
}
```
