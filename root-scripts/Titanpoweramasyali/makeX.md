# Titanpoweramasyali.js — makeX() (satır 533)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function makeX(c, p)
{
    var st = S(c);
    var X = {c: c, p: p, st: st, name: String(p.getName()), cur: []};

    X.cf = cfgGet(st);
    X.v = getView(X.name);

    return X;
}
```
