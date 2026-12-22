# asdasdasdad.js — hedefListesi() (satır 664)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefListesi(c) {
    var l = oyuncular(c), a = [];
    for (var i = 0; i < l.length; i++) a.push(String(l[i].getName()));
    a.sort();
    return a;
}
```
