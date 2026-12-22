# mask.js — makeX() (satır 683)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function makeX(c, p)
{
    var st = S(c);
    var X = {c: c, p: p, st: st, uid: String(p.getUniqueId()), name: String(p.getName()), cur: []};
    var pm = permsOf(st, p);

    X.admin = pm.admin;
    X.forger = pm.forger;
    X.v = getView(X.name);

    return X;
}
```
