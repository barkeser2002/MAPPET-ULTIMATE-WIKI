# athenaarena.js — statsGet() (satır 290)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function statsGet(st, uid, name)
{
    var s = jget(st, NS + "s." + uid, null);

    if (!s) s = {n: String(name), r: CFG.startRating, w: 0, l: 0, st: 0, bs: 0, v: 0};

    s.n = String(name);

    return s;
}
```
