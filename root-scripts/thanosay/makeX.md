# thanosay.js — makeX() (satır 987)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function makeX(c, p)
{
    var st = S(c);
    var X = {c: c, p: p, st: st, uid: String(p.getUniqueId()), name: String(p.getName()), cur: []};

    X.cf = cfgGet(st);
    X.v = getView(X.name);

    return X;
}
```
