# athenaarena.js — makeX() (satır 989)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function makeX(c, p)
{
    var st = S(c);
    var uid = String(p.getUniqueId());
    var name = String(p.getName());
    var X = {c: c, p: p, st: st, uid: uid, name: name, now: nowMs(), cur: []};

    X.roles = rolesOf(st, uid, name);
    X.admin = contains(X.roles, "admin");
    X.staff = X.roles.length > 0;
    X.v = getView(name);

    return X;
}
```
