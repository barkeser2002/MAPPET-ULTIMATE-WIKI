# codemanbilgisayar.js — mayinKazandiMi() (satır 3118)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function mayinKazandiMi(my) {
    for (var i = 0; i < my.w * my.h; i++) if (my.may.charAt(i) !== "1" && my.acik.charAt(i) !== "1") return false;
    return true;
}
```
