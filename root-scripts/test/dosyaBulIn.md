# test.js — dosyaBulIn() (satır 530)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaBulIn(arr, id) {
    if (!id) return null;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}
```
