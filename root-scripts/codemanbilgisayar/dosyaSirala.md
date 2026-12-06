# codemanbilgisayar.js — dosyaSirala() (satır 601)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaSirala(out) {
    out.sort(function (a, b) {
        var af = a.tur === "folder" ? 0 : 1, bf = b.tur === "folder" ? 0 : 1;
        if (af !== bf) return af - bf;
        return lk(a.ad) < lk(b.ad) ? -1 : (lk(a.ad) > lk(b.ad) ? 1 : 0);
    });
    return out;
}
```
