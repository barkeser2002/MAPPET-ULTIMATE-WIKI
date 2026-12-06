# test.js — haberTumunuOkundu() (satır 977)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function haberTumunuOkundu(p) {
    var arr = haberleriAl();
    var a = okunanHaberler(p);
    var map = {};
    for (var i = 0; i < a.length; i++) map[a[i]] = 1;
    for (var j = 0; j < arr.length; j++) {
        if (!map[arr[j].id]) { a.push(arr[j].id); map[arr[j].id] = 1; }
    }
    while (a.length > 200) a.shift();
    saveJSON("pc_news_okunan_" + lk(pName(p)), a);
}
```
