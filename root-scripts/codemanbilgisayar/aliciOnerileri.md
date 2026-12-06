# codemanbilgisayar.js — aliciOnerileri() (satır 2241)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function aliciOnerileri(kime, max) {
    var par = str(kime).split(/[,;]/);
    var son = lk(trim(par[par.length - 1]));
    var var1 = {};
    for (var i = 0; i < par.length - 1; i++) var1[lk(trim(par[i]))] = 1;
    var liste = rehberListe(), out = [];
    for (var j = 0; j < liste.length; j++) {
        var e = liste[j];
        if (var1[e.l]) continue;
        if (son && e.l.indexOf(son) < 0) continue;
        if (son && e.l === son) continue;
        out.push({ ad: e.ad, l: e.l, cevrim: cevrimiciMi(e.ad), son: e.son, bas: son ? (e.l.indexOf(son) === 0 ? 0 : 1) : 0 });
    }
    out.sort(function (a, b) {
        if (a.bas !== b.bas) return a.bas - b.bas;
        if (a.cevrim !== b.cevrim) return a.cevrim ? -1 : 1;
        return b.son - a.son;
    });
    return out.slice(0, max);
}
```
