# codemanbilgisayar.js — dosyaYol() (satır 609)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaYol(arr, id) {
    var yol = [], cur = id, guard = 0;
    while (cur && guard++ < 30) { var f = dosyaBul(arr, cur); if (!f) break; yol.unshift(f); cur = f.parent; }
    return yol;
}
```
