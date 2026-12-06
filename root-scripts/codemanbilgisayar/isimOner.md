# codemanbilgisayar.js — isimOner() (satır 514)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// en yakin isim onerisi (onek, sonra icerir, sonra harf farki)
function isimOner(q) {
    q = lk(trim(q));
    if (!q) return null;
    var liste = rehberListe(), en = null, puan = 999;
    for (var i = 0; i < liste.length; i++) {
        var l = liste[i].l, s;
        if (l.indexOf(q) === 0) s = 0;
        else if (l.indexOf(q) > 0) s = 1;
        else s = 2 + duzenlemeMesafe(l, q);
        if (s < puan) { puan = s; en = liste[i].ad; }
    }
    return puan <= 4 ? en : null;
}
```
