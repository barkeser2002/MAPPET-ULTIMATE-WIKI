# test.js — mailKutusuAl() (satır 663)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailKutusuAl(isim) {
    var key = "pc_mail_" + lk(isim);
    var arr = loadJSON(key, null);
    if (!arr || !arr.length) arr = [];
    var deg = false;
    for (var i = 0; i < arr.length; i++) {
        var id0 = arr[i] ? arr[i].id : null;
        var ok0 = arr[i] ? arr[i].okundu : null;
        var ku0 = arr[i] ? arr[i].kutu : null;
        var nm = mailNormalize(arr[i], i);
        if (!nm) { arr.splice(i, 1); i--; deg = true; continue; }
        arr[i] = nm;
        if (id0 !== nm.id || ok0 !== nm.okundu || ku0 !== nm.kutu) deg = true;
    }
    if (deg) saveJSON(key, arr);
    return arr;
}
```
