# asdasdasdad.js — secilenOyuncu() (satır 671)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function secilenOyuncu(c, p) {
    var a = hedefListesiFiltreli(c, p);
    if (a.length === 0) return "";
    var sec = ilkKelime(temizSecim(metin(PS(p).getString("krs_q_oyuncu"))));
    for (var i = 0; i < a.length; i++) if (a[i] === sec) return a[i];
    return a[0];
}
```
