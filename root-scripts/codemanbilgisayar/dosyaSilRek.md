# codemanbilgisayar.js — dosyaSilRek() (satır 619)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaSilRek(arr, id) {
    var silinecek = {}; silinecek[id] = 1;
    var deg = true, guard = 0;
    while (deg && guard++ < 40) {
        deg = false;
        for (var i = 0; i < arr.length; i++)
            if (silinecek[arr[i].parent] && !silinecek[arr[i].id]) { silinecek[arr[i].id] = 1; deg = true; }
    }
    var kalan = [], n = 0;
    for (var j = 0; j < arr.length; j++) { if (silinecek[arr[j].id]) n++; else kalan.push(arr[j]); }
    return { kalan: kalan, sayi: n };
}
```
