# codemanbilgisayar.js — klasorGarantile() (satır 635)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function klasorGarantile(arr, ad) {
    var f = klasorBulAd(arr, ad);
    if (f) return f.id;
    var nf = { id: uid("dir"), tur: "folder", ad: ad, parent: "", icerik: "", ts: nowMs() };
    arr.push(nf);
    return nf.id;
}
```
