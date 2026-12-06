# test.js — klasorBulAd() (satır 600)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function klasorBulAd(p, ad) {
    var arr = dosyalarAl(p);
    for (var i = 0; i < arr.length; i++) {
        if (arr[i].tur === "folder" && lk(arr[i].ad) === lk(ad)) return arr[i];
    }
    return null;
}
```
