# test.js — haberBul() (satır 952)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function haberBul(id) {
    var arr = haberleriAl();
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}
```
