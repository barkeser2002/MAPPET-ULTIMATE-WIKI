# test.js — okunmamisHaberSayisi() (satır 989)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function okunmamisHaberSayisi(p) {
    var arr = haberleriAl();
    var a = okunanHaberler(p);
    var map = {};
    for (var i = 0; i < a.length; i++) map[a[i]] = 1;
    var n = 0;
    for (var j = 0; j < arr.length; j++) if (!map[arr[j].id]) n++;
    return n;
}
```
