# guctasi.js — spend() (satır 203)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function spend(st, cf, uid, cost)
{
    if (!cf.enerji) return true;

    var o = enGet(st, cf, uid);

    if (o.e < cost) return false;

    o.e -= cost;
    jset(st, NS + "en." + uid, o);

    return true;
}
```
