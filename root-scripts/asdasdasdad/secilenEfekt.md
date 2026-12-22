# asdasdasdad.js — secilenEfekt() (satır 657)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function secilenEfekt(p, kat) {
    var l = katEfektleri(kat);
    var sec = ilkKelime(metin(PS(p).getString("krs_q_efekt")));
    for (var i = 0; i < l.length; i++) if (("#" + l[i].id) === sec) return l[i];
    return l[0];
}
```
