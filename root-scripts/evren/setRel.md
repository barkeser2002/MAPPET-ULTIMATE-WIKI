# evren.js — setRel() (satır 553)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function setRel(c, a, b, rel)
{
    var all = dget(c, "ev.rel", {});

    if (rel === "neutral") delete all[relKey(a, b)];
    else all[relKey(a, b)] = rel;

    dset(c, "ev.rel", all);
}
```
