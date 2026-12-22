# guctasi.js — fxAdd() (satır 330)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxAdd(uid, kind, x, y, z, max, r)
{
    var fx = mget(NS + "fx", []);

    fx.push({u: uid, k: kind, x: x, y: y, z: z, t: 0, m: max, r: r || 10});
    mset(NS + "fx", fx);
}
```
