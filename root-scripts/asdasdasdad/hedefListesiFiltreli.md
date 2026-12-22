# asdasdasdad.js — hedefListesiFiltreli() (satır 85)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefListesiFiltreli(c, p) {
    var a = hedefListesi(c);
    if (Number(PS(p).getNumber("kr_yakin")) !== 1) return a;
    var y = [];
    for (var i = 0; i < a.length; i++) {
        var oy = oyuncuBul(c, a[i]);
        if (oy === null) continue;
        if (lc(a[i]) === lc(p.getName()) || yakinMi(oy, p, 20)) y.push(a[i]);
    }
    return y;
}
```
