# test.js — haberleriAl() (satır 932)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function haberleriAl() {
    var arr = loadJSON("pc_news_global", null);
    if (!arr || !arr.length) {
        arr = varsayilanHaberler();
        saveJSON("pc_news_global", arr);
        return arr;
    }
    var deg = false;
    for (var i = 0; i < arr.length; i++) {
        var id0 = arr[i] ? arr[i].id : null;
        var ka0 = arr[i] ? arr[i].kategori : null;
        var nh = haberNormalize(arr[i], i);
        if (!nh) { arr.splice(i, 1); i--; deg = true; continue; }
        arr[i] = nh;
        if (id0 !== nh.id || ka0 !== nh.kategori) deg = true;
    }
    if (deg) saveJSON("pc_news_global", arr);
    return arr;
}
```
