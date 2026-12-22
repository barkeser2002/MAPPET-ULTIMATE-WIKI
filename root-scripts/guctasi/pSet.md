# guctasi.js — pSet() (satır 299)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function pSet(uid, P)
{
    mset(NS + "p." + uid, P);

    var pl = mget(NS + "pl", []);
    var any = P.bm > 0 || P.ov || P.nv;

    if (any && !contains(pl, uid)) pl.push(uid);
    if (!any) pl = without(pl, uid);

    mset(NS + "pl", pl);
}
```
