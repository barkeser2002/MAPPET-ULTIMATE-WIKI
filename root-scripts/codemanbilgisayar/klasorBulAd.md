# codemanbilgisayar.js — klasorBulAd() (satır 631)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function klasorBulAd(arr, ad) {
    for (var i = 0; i < arr.length; i++) if (arr[i].tur === "folder" && !arr[i].parent && lk(arr[i].ad) === lk(ad)) return arr[i];
    return null;
}
```
