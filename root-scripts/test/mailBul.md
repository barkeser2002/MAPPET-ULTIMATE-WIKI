# test.js — mailBul() (satır 710)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailBul(p, id) {
    if (!id) return null;
    var arr = maillerAl(p);
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}
```
