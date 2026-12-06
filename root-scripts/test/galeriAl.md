# test.js — galeriAl() (satır 844)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function galeriAl(p) {
    var key = "pc_gallery_" + lk(pName(p));
    var arr = loadJSON(key, null);
    if (!arr || !arr.length) arr = [];
    var deg = false;
    for (var i = 0; i < arr.length; i++) {
        var id0 = arr[i] ? arr[i].id : null;
        var ad0 = arr[i] ? arr[i].ad : null;
        var ng = galeriNormalize(arr[i], i);
        if (!ng) { arr.splice(i, 1); i--; deg = true; continue; }
        arr[i] = ng;
        if (id0 !== ng.id || ad0 !== ng.ad) deg = true;
    }
    if (deg) saveJSON(key, arr);
    return arr;
}
```
