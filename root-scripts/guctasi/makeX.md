# guctasi.js — makeX() (satır 1110)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function makeX(c, p)
{
    var st = S(c);
    var X = {c: c, p: p, st: st, uid: String(p.getUniqueId()), name: String(p.getName()), cur: []};

    X.cf = cfgGet(st);
    X.set = setsGet(st, X.uid);
    X.v = getView(X.name);

    return X;
}
```
