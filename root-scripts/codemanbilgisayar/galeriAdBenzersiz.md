# codemanbilgisayar.js — galeriAdBenzersiz() (satır 726)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function galeriAdBenzersiz(arr, ad, haric) {
    var aday = ad, s = 2;
    while (s < 60) {
        var v = false;
        for (var i = 0; i < arr.length; i++) if (arr[i].id !== haric && lk(arr[i].ad) === lk(aday)) { v = true; break; }
        if (!v) return aday;
        aday = ad + " (" + s + ")"; s++;
    }
    return ad + " " + nowMs().toString(36);
}
```
