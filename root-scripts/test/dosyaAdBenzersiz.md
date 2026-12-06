# test.js — dosyaAdBenzersiz() (satır 2327)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaAdBenzersiz(p, parent, ad, tur, haricId) {
    var arr = dosyalarAl(p);
    var ad0 = String(ad === null || ad === undefined ? "" : ad);
    var uzanti = "";
    if (tur !== "folder") {
        var nokta = ad0.lastIndexOf(".");
        if (nokta > 0) {
            uzanti = ad0.substring(nokta);
            ad0 = ad0.substring(0, nokta);
        }
    }
    var aday = ad0 + uzanti;
    var sayac = 2;
    while (sayac < 30) {
        var varMi = false;
        for (var i = 0; i < arr.length; i++) {
            if (haricId && arr[i].id === haricId) continue;
            if (String(arr[i].parent || "") !== String(parent || "")) continue;
            if (lk(arr[i].ad) === lk(aday)) { varMi = true; break; }
        }
        if (!varMi) return aday;
        aday = ad0 + " (" + sayac + ")" + uzanti;
        sayac++;
    }
    return ad0 + " (" + nowMs() + ")" + uzanti;
}
```
