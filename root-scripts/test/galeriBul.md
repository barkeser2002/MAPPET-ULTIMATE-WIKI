# test.js — galeriBul() (satır 865)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function galeriBul(p, id) {
    if (!id) return null;
    var arr = galeriAl(p);
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}
```
