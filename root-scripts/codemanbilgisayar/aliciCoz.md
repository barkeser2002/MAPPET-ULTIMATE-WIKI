# codemanbilgisayar.js — aliciCoz() (satır 940)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function aliciCoz(s) {
    var par = str(s).split(/[,;\s]+/), out = [], gor = {};
    for (var i = 0; i < par.length; i++) {
        var a = trim(par[i]).replace(/^@/, "");
        if (!a || gor[lk(a)]) continue;
        gor[lk(a)] = 1;
        out.push(a);
    }
    return out;
}
```
