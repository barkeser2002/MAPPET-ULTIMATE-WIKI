# codemanbilgisayar.js — dosyaAdBenzersiz() (satır 642)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaAdBenzersiz(arr, parent, ad, haricId) {
    var kok = ad, uz = "";
    var nokta = ad.lastIndexOf(".");
    if (nokta > 0) { kok = ad.substring(0, nokta); uz = ad.substring(nokta); }
    var aday = ad, s = 2;
    while (s < 60) {
        var var1 = false;
        for (var i = 0; i < arr.length; i++) {
            if (haricId && arr[i].id === haricId) continue;
            if (str(arr[i].parent) === str(parent) && lk(arr[i].ad) === lk(aday)) { var1 = true; break; }
        }
        if (!var1) return aday;
        aday = kok + " (" + s + ")" + uz;
        s++;
    }
    return kok + "_" + nowMs().toString(36) + uz;
}
```
