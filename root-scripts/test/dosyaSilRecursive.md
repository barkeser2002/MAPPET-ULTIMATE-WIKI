# test.js — dosyaSilRecursive() (satır 577)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaSilRecursive(p, id) {
    var arr = dosyalarAl(p);
    var sil = {};
    sil[id] = 1;
    var deg = true;
    var guard = 0;
    while (deg && guard < 40) {
        deg = false;
        guard++;
        for (var i = 0; i < arr.length; i++) {
            if (sil[arr[i].parent] && !sil[arr[i].id]) { sil[arr[i].id] = 1; deg = true; }
        }
    }
    var kalan = [];
    var sayi = 0;
    for (var j = 0; j < arr.length; j++) {
        if (sil[arr[j].id]) sayi++;
        else kalan.push(arr[j]);
    }
    dosyalarYaz(p, kalan);
    return sayi;
}
```
