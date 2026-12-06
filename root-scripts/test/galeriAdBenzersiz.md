# test.js — galeriAdBenzersiz() (satır 2354)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function galeriAdBenzersiz(p, ad, haricId) {
    var arr = galeriAl(p);
    var ad0 = String(ad === null || ad === undefined ? "" : ad);
    if (!trim(ad0)) ad0 = "Cizim";
    var aday = ad0;
    var sayac = 2;
    while (sayac < 30) {
        var varMi = false;
        for (var i = 0; i < arr.length; i++) {
            if (haricId && arr[i].id === haricId) continue;
            if (lk(arr[i].ad) === lk(aday)) { varMi = true; break; }
        }
        if (!varMi) return aday;
        aday = ad0 + " (" + sayac + ")";
        sayac++;
    }
    return ad0 + " (" + nowMs() + ")";
}
```
